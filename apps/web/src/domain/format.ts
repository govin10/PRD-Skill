export const BANKS = ['BCA', 'BRI', 'Mandiri', 'BNI', 'BSI', 'CIMB Niaga'] as const;

export const rupiah = (n: number): string => 'Rp' + Number(n).toLocaleString('id-ID');

/** Menyamarkan nomor rekening: tiga digit awal dan akhir saja (FR-04, NFR-05). */
export function maskAccount(account: string): string {
  if (account.length <= 6) return account;
  return account.slice(0, 3) + '•'.repeat(account.length - 6) + account.slice(-3);
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return (
    d
      .toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      .replace(',', '') + ' WIB'
  );
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.');
}

const DUMMY_NAMES = [
  'Siti Rahmawati', 'Budi Santoso', 'Dewi Lestari', 'Agus Prasetyo', 'Rina Wulandari',
  'Hendra Gunawan', 'Maya Kusuma', 'Andi Pratama', 'Nur Aini', 'Rizky Ramadhan'
];

/** Nama penerima dummy, ditentukan dari digit terakhir rekening. Bukan data nyata. */
export const dummyRecipientName = (account: string): string =>
  DUMMY_NAMES[Number(account.slice(-1)) || 0] ?? DUMMY_NAMES[0]!;
