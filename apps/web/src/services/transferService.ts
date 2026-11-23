import { canCheckStatus, initialStatusFor } from '../domain/rules';
import type { CheckOutcome, Cause, ScenarioKey, Transaction } from '../domain/types';
import { dummyRecipientName } from '../domain/format';
import { formatTime } from '../domain/format';

/**
 * Simulasi layanan transfer. TIDAK ada backend atau pembayaran sungguhan.
 * Seluruh "bukti" penyebab di sini adalah data simulasi dan diberi label sumbernya.
 */

/** Durasi simulasi (ms). Dapat diubah oleh pengujian. */
export const timing = { submitMs: 1400, waitMs: 2400, checkMs: 1300, toastMs: 2600 };

export const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const SIM_SOURCE = 'Data sistem (simulasi)';

const randomDigits = (n: number, rnd: () => number): string =>
  Array.from({ length: n }, () => Math.floor(rnd() * 10)).join('');

export function generateTransactionId(now: Date, rnd: () => number = Math.random): string {
  return 'TRX' + now.toISOString().slice(0, 10).replace(/-/g, '') + randomDigits(5, rnd);
}

export interface BuildTransactionInput {
  bank: string;
  accountNumber: string;
  amount: number;
  scenario: ScenarioKey;
  now: Date;
  retryOf?: string | null;
  rnd?: () => number;
}

/** Membuat transaksi sesuai skenario. Penyebab hanya diisi bila ada bukti di data simulasi. */
export function buildTransaction(input: BuildTransactionInput): Transaction {
  const { bank, accountNumber, amount, scenario, now, retryOf = null, rnd = Math.random } = input;
  let cause: Cause | null = null;
  let retrySafe = false;

  if (scenario === 'failed_known') {
    cause = { kind: 'connection', text: 'Koneksi ke sistem terputus sebelum permintaan transfer diterima.', source: SIM_SOURCE };
    retrySafe = true;
  } else if (scenario === 'processing') {
    cause = {
      kind: 'timeout',
      text: 'Aplikasi belum menerima hasil akhir dari sistem (waktu tunggu habis). Ini belum berarti transaksi gagal.',
      source: SIM_SOURCE
    };
  }

  return {
    id: generateTransactionId(now, rnd),
    ref: 'REF' + randomDigits(9, rnd),
    status: initialStatusFor(scenario),
    amount,
    accountNumber,
    bank,
    recipientName: dummyRecipientName(accountNumber),
    createdAt: now.toISOString(),
    scenario,
    retryOf,
    retriedBy: null,
    cause,
    retrySafe,
    checks: 0,
    lastCheckAt: null,
    checkNote: null
  };
}

export interface StatusCheckResult {
  transaction: Transaction;
  /** Perubahan saldo akibat pemeriksaan (negatif bila transaksi menjadi Berhasil). */
  balanceDelta: number;
}

/** Menerapkan hasil pemeriksaan status. Hanya berlaku untuk transaksi Sedang Diproses. */
export function applyStatusCheck(tx: Transaction, outcome: CheckOutcome, now: Date): StatusCheckResult {
  if (!canCheckStatus(tx)) return { transaction: tx, balanceDelta: 0 };
  const iso = now.toISOString();
  const base: Transaction = { ...tx, checks: tx.checks + 1, lastCheckAt: iso };

  if (outcome === 'success') return { transaction: { ...base, status: 'success', checkNote: null }, balanceDelta: -tx.amount };

  if (outcome === 'failed') {
    return {
      transaction: {
        ...base,
        status: 'failed',
        scenario: 'failed_known',
        retrySafe: true,
        checkNote: null,
        cause: { kind: 'rejected', text: 'Permintaan transfer tidak diteruskan ke bank tujuan.', source: SIM_SOURCE }
      },
      balanceDelta: 0
    };
  }

  return {
    transaction: {
      ...base,
      checkNote: `Status belum berubah dan masih diproses (diperiksa pukul ${formatTime(iso)}). Mohon tunggu sebelum memeriksa lagi.`
    },
    balanceDelta: 0
  };
}
