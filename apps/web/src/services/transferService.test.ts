import { describe, expect, it } from 'vitest';
import { makeTx } from '../test/fixtures';
import { applyStatusCheck, buildTransaction, generateTransactionId } from './transferService';

const base = { bank: 'BCA', accountNumber: '1234567891', amount: 100_000, now: new Date('2026-11-23T01:00:00Z') };

describe('buildTransaction', () => {
  it('success: Berhasil tanpa penyebab', () => {
    const tx = buildTransaction({ ...base, scenario: 'success' });
    expect(tx).toMatchObject({ status: 'success', cause: null, retrySafe: false, retriedBy: null });
  });
  it('failed_known: bukti koneksi + aman diulang', () => {
    const tx = buildTransaction({ ...base, scenario: 'failed_known' });
    expect(tx).toMatchObject({ status: 'failed', retrySafe: true });
    expect(tx.cause?.kind).toBe('connection');
  });
  it('failed_unknown: tanpa penyebab dan tidak aman diulang', () => {
    expect(buildTransaction({ ...base, scenario: 'failed_unknown' })).toMatchObject({ status: 'failed', cause: null, retrySafe: false });
  });
  it('processing: timeout → Sedang Diproses, bukan Gagal', () => {
    const tx = buildTransaction({ ...base, scenario: 'processing' });
    expect(tx.status).toBe('processing');
    expect(tx.cause?.kind).toBe('timeout');
    expect(tx.retrySafe).toBe(false);
  });
  it('ID unik berformat TRXyyyymmdd#####', () => {
    expect(generateTransactionId(base.now, () => 0.1)).toBe('TRX2026112311111');
  });
});

describe('applyStatusCheck', () => {
  const now = new Date('2026-11-23T02:00:00Z');
  it('masih diproses: status tetap, jumlah cek bertambah, ada catatan', () => {
    const r = applyStatusCheck(makeTx('processing'), 'still', now);
    expect(r.transaction.status).toBe('processing');
    expect(r.transaction.checks).toBe(1);
    expect(r.transaction.checkNote).toContain('belum berubah');
    expect(r.balanceDelta).toBe(0);
  });
  it('menjadi Berhasil: saldo berkurang sebesar nominal', () => {
    const r = applyStatusCheck(makeTx('processing'), 'success', now);
    expect(r.transaction.status).toBe('success');
    expect(r.balanceDelta).toBe(-100_000);
  });
  it('menjadi Gagal: penyebab terverifikasi dan aman diulang', () => {
    const r = applyStatusCheck(makeTx('processing'), 'failed', now);
    expect(r.transaction).toMatchObject({ status: 'failed', retrySafe: true });
    expect(r.transaction.cause?.source).toContain('simulasi');
  });
  it('tidak mengubah transaksi yang bukan Sedang Diproses', () => {
    const tx = makeTx('failed_unknown');
    expect(applyStatusCheck(tx, 'success', now).transaction).toBe(tx);
  });
});
