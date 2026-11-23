import { screen, waitFor, within } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { ScenarioKey } from '../domain/types';
import { timing } from '../services/transferService';
import { renderApp } from './helpers';

async function transfer(user: UserEvent, scenario: ScenarioKey, account = '1234567891', amount = '100000') {
  await user.click(screen.getByRole('radio', { name: new RegExp(scenarioLabel[scenario]) }));
  if (!screen.queryByRole('button', { name: 'Transfer Bank' })) await user.click(navBtn('Beranda'));
  await user.click(screen.getByRole('button', { name: 'Transfer Bank' }));
  await user.selectOptions(screen.getByLabelText('Bank tujuan'), 'BCA');
  await user.type(screen.getByLabelText('Nomor rekening'), account);
  await user.type(screen.getByLabelText('Nominal transfer'), amount);
  await user.click(screen.getByRole('button', { name: 'Lanjutkan' }));
  await user.click(screen.getByRole('button', { name: 'Konfirmasi' }));
  for (const d of '123456') await user.click(screen.getByRole('button', { name: d }));
  await screen.findByRole('heading', { level: 1, name: /Berhasil|Gagal|Sedang Diproses/ });
}
const navBtn = (name: string) => within(screen.getByRole('navigation', { name: 'Navigasi utama' })).getByRole('button', { name });
const scenarioLabel: Record<ScenarioKey, string> = {
  success: '^Berhasil', failed_known: 'penyebab terverifikasi', failed_unknown: 'penyebab belum dapat dipastikan', processing: 'respons belum diterima'
};

describe('Skenario 1 – Transfer berhasil', () => {
  it('menampilkan status Berhasil dan detail; tanpa Coba Kembali/Periksa Status', async () => {
    const { user } = renderApp();
    await transfer(user, 'success');
    expect(screen.getByRole('heading', { level: 1, name: 'Berhasil' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Coba Kembali' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Periksa Status' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Detail Transaksi' }));
    expect(screen.getByText(/^TRX/)).toBeInTheDocument();
    expect(screen.getByText('Transaksi selesai.')).toBeInTheDocument();
  });
});

describe('Skenario 2 – Transfer gagal', () => {
  it('penyebab terverifikasi + aman diulang → Coba Kembali tersedia dan mengisi ulang data', async () => {
    const { user } = renderApp();
    await transfer(user, 'failed_known');
    expect(screen.getByRole('heading', { level: 1, name: 'Gagal' })).toBeInTheDocument();
    expect(screen.getByText(/Koneksi ke sistem terputus/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Detail Transaksi' })).toBeInTheDocument(); // BR#7: periksa detail sebelum mengulang
    await user.click(screen.getByRole('button', { name: 'Coba Kembali' }));
    expect(screen.getByText(/percobaan ulang/i)).toBeInTheDocument();
    expect(screen.getByText('Rp100.000')).toBeInTheDocument();
  });

  it('percobaan ulang tidak dapat dilakukan dua kali untuk transaksi yang sama', async () => {
    const { user } = renderApp();
    await transfer(user, 'failed_known');
    await user.click(screen.getByRole('button', { name: 'Coba Kembali' }));
    await user.click(screen.getByRole('radio', { name: /^Berhasil/ }));
    await user.click(screen.getByRole('button', { name: 'Konfirmasi' }));
    for (const d of '123456') await user.click(screen.getByRole('button', { name: d }));
    await screen.findByRole('heading', { level: 1, name: 'Berhasil' });
    await user.click(screen.getByRole('button', { name: 'Kembali ke Beranda' }));
    await user.click(navBtn('Riwayat'));
    const oldFailed = screen.getAllByTestId('tx-item').find((el) => within(el).queryByText('Gagal') && el.textContent?.includes('Budi'));
    expect(oldFailed).toBeDefined();
    await user.click(oldFailed!);
    await user.click(screen.getByRole('button', { name: 'Lihat informasi kendala' }));
    expect(screen.queryByRole('button', { name: 'Coba Kembali' })).not.toBeInTheDocument();
    expect(screen.getAllByText(/sudah dicoba kembali/i).length).toBeGreaterThan(0);
  });

  it('penyebab belum dapat dipastikan → tanpa Coba Kembali (BR#5/#7)', async () => {
    const { user } = renderApp();
    await transfer(user, 'failed_unknown');
    expect(screen.getAllByText('Penyebab belum dapat dipastikan.').length).toBeGreaterThan(0);
    expect(screen.queryByRole('button', { name: 'Coba Kembali' })).not.toBeInTheDocument();
    expect(screen.getByText(/tidak ditampilkan karena sistem belum memastikan/)).toBeInTheDocument();
  });
});

describe('Skenario 3 – Sedang diproses', () => {
  it('mengarahkan menunggu/memeriksa status tanpa opsi transfer ulang (BR#3/#4)', async () => {
    const { user } = renderApp();
    await transfer(user, 'processing');
    expect(screen.getByRole('heading', { level: 1, name: 'Sedang Diproses' })).toBeInTheDocument();
    expect(screen.getByText(/Jangan transfer ulang/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Periksa Status' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Coba Kembali' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Transfer Bank|Transfer ulang/i })).not.toBeInTheDocument();
  });

  it('Periksa Status: masih diproses, lalu berubah Berhasil – status konsisten di Riwayat', async () => {
    const { user } = renderApp();
    await transfer(user, 'processing');
    await user.click(screen.getByRole('button', { name: 'Periksa Status' }));
    await waitFor(() => expect(screen.getByText(/Status belum berubah/)).toBeInTheDocument());
    expect(screen.getByRole('heading', { level: 1, name: 'Sedang Diproses' })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Hasil pemeriksaan status'), 'success');
    await user.click(screen.getByRole('button', { name: 'Periksa Status' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: 'Berhasil' })).toBeInTheDocument());
    expect(screen.queryByRole('button', { name: 'Periksa Status' })).not.toBeInTheDocument();
  });
});

describe('Validasi form transfer', () => {
  it('menampilkan error dan tidak berpindah halaman', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: 'Transfer Bank' }));
    await user.click(screen.getByRole('button', { name: 'Lanjutkan' }));
    expect(screen.getByText('Pilih bank tujuan.')).toBeInTheDocument();
    expect(screen.getByText('Nomor rekening wajib diisi.')).toBeInTheDocument();
    expect(screen.getByText('Nominal transfer wajib diisi.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Transfer ke Rekening Bank' })).toBeInTheDocument();
  });

  it('saldo tidak mencukupi', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: 'Transfer Bank' }));
    await user.selectOptions(screen.getByLabelText('Bank tujuan'), 'BCA');
    await user.type(screen.getByLabelText('Nomor rekening'), '1234567891');
    await user.type(screen.getByLabelText('Nominal transfer'), '99999999');
    await user.click(screen.getByRole('button', { name: 'Lanjutkan' }));
    expect(screen.getByText('Saldo tidak mencukupi untuk nominal ini.')).toBeInTheDocument();
  });
});

describe('Konsistensi & persistensi', () => {
  it('Riwayat awal memuat tiga status', async () => {
    const { user } = renderApp();
    await user.click(navBtn('Riwayat'));
    const items = screen.getAllByTestId('tx-item');
    for (const label of ['Berhasil', 'Gagal', 'Sedang Diproses'])
      expect(items.some((i) => within(i).queryByText(label))).toBe(true);
  });

  it('filter Riwayat bekerja', async () => {
    const { user } = renderApp();
    await user.click(navBtn('Riwayat'));
    await user.click(screen.getByRole('button', { name: 'Gagal' }));
    for (const i of screen.getAllByTestId('tx-item')) expect(within(i).getByText('Gagal')).toBeInTheDocument();
  });
});

describe('Bantuan & konsistensi status', () => {
  it('Pusat Bantuan dapat diakses dari halaman kendala dan membuat laporan simulasi dengan ID transaksi', async () => {
    const { user } = renderApp();
    await transfer(user, 'failed_unknown');
    await user.click(screen.getByRole('button', { name: 'Pusat Bantuan' }));
    await user.click(screen.getByRole('button', { name: 'Hubungi Layanan Pelanggan' }));
    expect(screen.getByText(/^TRX/)).toBeInTheDocument();
    expect(screen.getByText(/Nomor rekening tetap disamarkan/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Kirim laporan (simulasi)' }));
    expect(screen.getByText('Laporan simulasi dibuat')).toBeInTheDocument();
  });

  it('status pada hasil, detail, dan riwayat konsisten setelah Periksa Status', async () => {
    const { user } = renderApp();
    await transfer(user, 'processing');
    await user.selectOptions(screen.getByLabelText('Hasil pemeriksaan status'), 'success');
    await user.click(screen.getByRole('button', { name: 'Periksa Status' }));
    await screen.findByRole('heading', { level: 1, name: 'Berhasil' });
    await user.click(screen.getByRole('button', { name: 'Detail Transaksi' }));
    expect(within(screen.getByRole('main')).getAllByText('Berhasil').length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: 'Kembali' }));
    await user.click(screen.getByRole('button', { name: 'Kembali ke Beranda' }));
    await user.click(navBtn('Riwayat'));
    await user.click(screen.getByRole('button', { name: 'Sedang diproses' }));
    expect(screen.getAllByTestId('tx-item')).toHaveLength(1); // hanya data awal; transaksi baru sudah Berhasil
  });
});

describe('Keamanan alur (NFR-04, NFR-05)', () => {
  it('klik ganda saat memproses hanya membuat satu transaksi; PIN tidak tersimpan', async () => {
    const { user } = renderApp();
    timing.submitMs = 80;
    await user.click(screen.getByRole('button', { name: 'Transfer Bank' }));
    await user.selectOptions(screen.getByLabelText('Bank tujuan'), 'BCA');
    await user.type(screen.getByLabelText('Nomor rekening'), '1234567891');
    await user.type(screen.getByLabelText('Nominal transfer'), '100000');
    await user.click(screen.getByRole('button', { name: 'Lanjutkan' }));
    await user.click(screen.getByRole('button', { name: 'Konfirmasi' }));
    for (const d of '908172') await user.click(screen.getByRole('button', { name: d }));
    await user.click(screen.getByRole('button', { name: 'Lewati PIN (dummy)' }));
    await user.click(screen.getByRole('button', { name: 'Lewati PIN (dummy)' }));
    await screen.findByRole('heading', { level: 1, name: 'Berhasil' });
    await user.click(screen.getByRole('button', { name: 'Kembali ke Beranda' }));
    await user.click(navBtn('Riwayat'));
    expect(screen.getAllByTestId('tx-item')).toHaveLength(6); // 5 data awal + 1 baru
    const stored = window.localStorage.getItem('dana-transfer-recovery:prototype:v1') ?? '';
    expect(stored).not.toContain('908172');
    expect(stored).not.toMatch(/"pin"/i);
  });
});
