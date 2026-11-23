import type { ScenarioKey, Transaction, TxStatus } from './types';

/**
 * Aturan bisnis PRD §7 dan FR-01..FR-07 yang dapat diuji secara terpisah dari UI.
 */

export const STATUS_META: Record<TxStatus, { label: string; icon: 'check' | 'x' | 'clock'; tone: 'ok' | 'bad' | 'wait' }> = {
  success: { label: 'Berhasil', icon: 'check', tone: 'ok' },
  failed: { label: 'Gagal', icon: 'x', tone: 'bad' },
  processing: { label: 'Sedang Diproses', icon: 'clock', tone: 'wait' }
};

export const SCENARIOS: Record<ScenarioKey, { label: string; description: string }> = {
  success: { label: 'Berhasil', description: 'Transfer selesai; detail transaksi tersedia.' },
  failed_known: {
    label: 'Gagal – penyebab terverifikasi, aman diulang',
    description: 'Data simulasi memuat bukti penyebab (koneksi terputus) dan menyatakan pengulangan aman → tombol Coba Kembali muncul.'
  },
  failed_unknown: {
    label: 'Gagal – penyebab belum dapat dipastikan',
    description: 'Status Gagal tanpa bukti penyebab dan tanpa kepastian aman diulang → tidak ada tombol Coba Kembali.'
  },
  processing: {
    label: 'Sedang diproses – respons belum diterima (timeout)',
    description: 'Status belum pasti; pengguna diarahkan menunggu dan memeriksa status. Tanpa opsi transfer ulang.'
  }
};

/** Setelah jumlah pemeriksaan ini tanpa perubahan, panduan menekankan layanan pelanggan (asumsi A-03). */
export const ESCALATION_AFTER_CHECKS = 2;

/** BR #6, FR-06: coba kembali hanya bila pasti Gagal, aman diulang, dan belum pernah diulang. */
export const canRetry = (tx: Transaction): boolean => tx.status === 'failed' && tx.retrySafe && tx.retriedBy === null;

/** BR #3, #4: transaksi yang masih diproses hanya boleh diperiksa statusnya, bukan diulang. */
export const canCheckStatus = (tx: Transaction): boolean => tx.status === 'processing';

export const hasIssue = (tx: Transaction): boolean => tx.status !== 'success';

/** Skenario → status awal transaksi. Timeout/respons belum diterima bukan Gagal (BR #3). */
export function initialStatusFor(scenario: ScenarioKey): TxStatus {
  if (scenario === 'success') return 'success';
  if (scenario === 'processing') return 'processing';
  return 'failed';
}

export type CauseView =
  | { verified: true; text: string; source: string }
  | { verified: false; text: string };

/** BR #9, #10: penyebab hanya tampil bila terverifikasi; selain itu pernyataan netral. */
export function causeView(tx: Transaction): CauseView {
  if (tx.cause) return { verified: true, text: tx.cause.text, source: tx.cause.source };
  return { verified: false, text: 'Penyebab belum dapat dipastikan.' };
}

/**
 * Panduan penanganan sesuai status dan bukti (FR-03).
 * Teks memakai penanda **tebal** yang dirender oleh komponen RichText.
 */
export function guidanceFor(tx: Transaction): string[] {
  if (tx.status === 'success') return [];

  if (tx.status === 'processing') {
    return [
      'Tunggu beberapa saat, lalu ketuk **Periksa Status** untuk melihat pembaruan.',
      '**Jangan transfer ulang** sebelum status dipastikan, agar tidak terjadi transaksi ganda.',
      'Anda juga dapat memeriksa status di **Riwayat** atau Detail Transaksi.',
      tx.checks >= ESCALATION_AFTER_CHECKS
        ? 'Status belum jelas setelah beberapa kali pemeriksaan: **hubungi layanan pelanggan** dengan menyertakan ID transaksi.'
        : 'Jika status tidak kunjung jelas, hubungi layanan pelanggan dengan ID transaksi.'
    ];
  }

  if (tx.retriedBy) {
    return [
      'Transaksi ini sudah dicoba kembali, sehingga opsi Coba Kembali tidak ditampilkan lagi.',
      'Periksa transaksi baru di **Riwayat** untuk melihat statusnya.',
      'Jika ada kendala pada transaksi baru, hubungi **layanan pelanggan** dengan ID transaksi.'
    ];
  }

  if (tx.retrySafe) {
    const steps: string[] = [];
    // FR-03: saran memeriksa koneksi hanya bila bukti sistem mendukung.
    if (tx.cause?.kind === 'connection') steps.push('Pastikan koneksi internet Anda stabil.');
    steps.push(
      'Periksa **Detail Transaksi** atau Riwayat untuk memastikan status transaksi ini Gagal.',
      'Jika sudah yakin, ketuk **Coba Kembali**. Periksa kembali rekening tujuan dan nominal sebelum konfirmasi.'
    );
    return steps;
  }

  return [
    'Periksa **Detail Transaksi** dan **Riwayat** untuk melihat informasi yang tersedia.',
    'Opsi coba kembali belum ditampilkan karena sistem belum memastikan bahwa pengulangan aman.',
    'Hubungi **layanan pelanggan** dengan menyertakan ID transaksi.'
  ];
}

/** Ringkasan satu baris untuk kolom "Informasi tambahan" pada detail transaksi. */
export function additionalInfo(tx: Transaction): string {
  if (tx.status === 'success') return 'Transaksi selesai.';
  if (tx.status === 'processing') return 'Hasil akhir belum diterima; status masih perlu diperiksa.';
  return causeView(tx).text;
}
