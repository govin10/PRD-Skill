import { describe, expect, it } from 'vitest';
import { makeTx } from '../test/fixtures';
import { additionalInfo, canCheckStatus, canRetry, causeView, guidanceFor, hasIssue, initialStatusFor } from './rules';

describe('Business Rules – status & coba kembali', () => {
  it('BR#2/#3: skenario menghasilkan tepat tiga status; timeout bukan Gagal', () => {
    expect(initialStatusFor('success')).toBe('success');
    expect(initialStatusFor('failed_known')).toBe('failed');
    expect(initialStatusFor('failed_unknown')).toBe('failed');
    expect(initialStatusFor('processing')).toBe('processing');
  });

  it('BR#5/#6: Coba Kembali hanya untuk Gagal + aman diulang + belum diulang', () => {
    expect(canRetry(makeTx('failed_known'))).toBe(true);
    expect(canRetry(makeTx('failed_unknown'))).toBe(false);
    expect(canRetry(makeTx('processing'))).toBe(false);
    expect(canRetry(makeTx('success'))).toBe(false);
    expect(canRetry(makeTx('failed_known', { retriedBy: 'TRX2' }))).toBe(false);
  });

  it('BR#3/#4: Sedang Diproses hanya dapat diperiksa, tidak dapat diulang', () => {
    const tx = makeTx('processing');
    expect(canCheckStatus(tx)).toBe(true);
    expect(canRetry(tx)).toBe(false);
    expect(canCheckStatus(makeTx('failed_known'))).toBe(false);
  });

  it('hasIssue: hanya status selain Berhasil', () => {
    expect(hasIssue(makeTx('success'))).toBe(false);
    expect(hasIssue(makeTx('failed_unknown'))).toBe(true);
    expect(hasIssue(makeTx('processing'))).toBe(true);
  });
});

describe('Business Rules – penyebab kendala', () => {
  it('BR#9: penyebab terverifikasi hanya bila ada bukti', () => {
    const v = causeView(makeTx('failed_known'));
    expect(v.verified).toBe(true);
    if (v.verified) expect(v.source).toContain('simulasi');
  });

  it('BR#10: tanpa bukti → pernyataan netral, tidak mengarang penyebab', () => {
    const v = causeView(makeTx('failed_unknown'));
    expect(v.verified).toBe(false);
    expect(v.text).toBe('Penyebab belum dapat dipastikan.');
  });

  it('timeout dijelaskan sebagai belum berarti gagal', () => {
    expect(causeView(makeTx('processing')).text).toContain('belum berarti transaksi gagal');
  });
});

describe('FR-03 – panduan penanganan', () => {
  const text = (steps: string[]) => steps.join(' ');

  it('Sedang Diproses: menunggu/periksa status, melarang transfer ulang', () => {
    const t = text(guidanceFor(makeTx('processing')));
    expect(t).toContain('Periksa Status');
    expect(t).toContain('Jangan transfer ulang');
    expect(t).not.toContain('ketuk **Coba Kembali**');
  });

  it('eskalasi ke layanan pelanggan setelah beberapa kali pemeriksaan tanpa perubahan', () => {
    expect(text(guidanceFor(makeTx('processing', { checks: 2 })))).toContain('hubungi layanan pelanggan');
  });

  it('saran koneksi hanya bila bukti sistem mendukung', () => {
    expect(text(guidanceFor(makeTx('failed_known')))).toContain('koneksi internet');
    expect(text(guidanceFor(makeTx('failed_unknown')))).not.toContain('koneksi internet');
    expect(text(guidanceFor(makeTx('processing')))).not.toContain('koneksi internet');
  });

  it('Gagal aman diulang menyarankan Coba Kembali; tidak aman → tidak', () => {
    expect(text(guidanceFor(makeTx('failed_known')))).toContain('Coba Kembali');
    expect(text(guidanceFor(makeTx('failed_unknown')))).not.toContain('ketuk **Coba Kembali**');
  });

  it('transaksi yang sudah diulang tidak lagi menyuruh mengetuk Coba Kembali', () => {
    expect(text(guidanceFor(makeTx('failed_known', { retriedBy: 'TRX9' })))).not.toContain('ketuk **Coba Kembali**');
  });

  it('Berhasil tidak memiliki panduan', () => {
    expect(guidanceFor(makeTx('success'))).toEqual([]);
  });

  it('additionalInfo konsisten dengan status', () => {
    expect(additionalInfo(makeTx('success'))).toBe('Transaksi selesai.');
    expect(additionalInfo(makeTx('failed_unknown'))).toBe('Penyebab belum dapat dipastikan.');
  });
});
