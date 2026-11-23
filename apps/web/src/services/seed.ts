import type { AppData, ScenarioKey, Transaction, TxStatus } from '../domain/types';
import { buildTransaction } from './transferService';

export const INITIAL_BALANCE = 2_450_000;

/** Data awal (dummy) agar ketiga status terlihat di Riwayat sejak pertama dibuka. */
export function createInitialData(now: Date = new Date()): AppData {
  const H = 3_600_000;
  const D = 24 * H;
  const seed = (status: TxStatus, amount: number, account: string, bank: string, agoMs: number, scenario: ScenarioKey, n: number): Transaction => {
    const when = new Date(now.getTime() - agoMs);
    // rnd deterministik agar ID data awal stabil antar pemuatan
    let i = n;
    const rnd = () => ((i = (i * 9301 + 49297) % 233280) / 233280);
    const tx = buildTransaction({ bank, accountNumber: account, amount, scenario, now: when, rnd });
    return { ...tx, status };
  };

  return {
    balance: INITIAL_BALANCE,
    hideBalance: false,
    scenario: 'success',
    checkOutcome: 'still',
    transactions: [
      seed('processing', 500_000, '1234567894', 'BNI', 2 * H, 'processing', 11),
      seed('success', 250_000, '8801234567', 'BCA', 1 * D, 'success', 22),
      seed('success', 1_200_000, '0987654321', 'BRI', 3 * D, 'success', 33),
      seed('failed', 75_000, '5550001232', 'Mandiri', 5 * D, 'failed_unknown', 44),
      seed('success', 90_000, '7771234561', 'BCA', 8 * D, 'success', 55)
    ]
  };
}
