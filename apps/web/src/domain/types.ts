/**
 * Tipe domain. Mengikuti PRD: hanya tiga status transaksi (Business Rule #2).
 */
export type TxStatus = 'success' | 'failed' | 'processing';

/** Skenario simulasi yang dapat dipilih di panel pengujian. */
export type ScenarioKey = 'success' | 'failed_known' | 'failed_unknown' | 'processing';

/** Hasil yang dikembalikan simulasi ketika pengguna menekan "Periksa Status". */
export type CheckOutcome = 'still' | 'success' | 'failed';

/**
 * Penyebab kendala. Objek ini hanya ada bila terdapat bukti di data simulasi
 * (Business Rule #9). Jika tidak ada bukti, `Transaction.cause` bernilai null.
 */
export interface Cause {
  kind: 'connection' | 'timeout' | 'rejected';
  text: string;
  source: string;
}

export interface Transaction {
  id: string;
  ref: string;
  status: TxStatus;
  amount: number;
  accountNumber: string;
  bank: string;
  recipientName: string;
  /** ISO 8601 */
  createdAt: string;
  scenario: ScenarioKey;
  /** ID transaksi yang diulang melalui Coba Kembali. */
  retryOf: string | null;
  /** ID transaksi baru yang dibuat dari Coba Kembali (mencegah pengulangan ganda). */
  retriedBy: string | null;
  cause: Cause | null;
  /** Hanya true bila sistem menyatakan pengulangan aman (Business Rule #6). */
  retrySafe: boolean;
  checks: number;
  lastCheckAt: string | null;
  checkNote: string | null;
}

export interface TransferDraft {
  bank: string;
  accountNumber: string;
  /** Digit saja, tanpa pemisah ribuan. */
  amount: string;
}

export type TransferErrors = Partial<Record<keyof TransferDraft, string>>;

export interface AppData {
  balance: number;
  hideBalance: boolean;
  scenario: ScenarioKey;
  checkOutcome: CheckOutcome;
  transactions: Transaction[];
}
