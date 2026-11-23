import type { ScenarioKey, Transaction } from '../domain/types';
import { buildTransaction } from '../services/transferService';

export const makeTx = (scenario: ScenarioKey, patch: Partial<Transaction> = {}): Transaction => ({
  ...buildTransaction({ bank: 'BCA', accountNumber: '1234567891', amount: 100_000, scenario, now: new Date('2026-11-23T01:00:00Z'), rnd: () => 0.5 }),
  ...patch
});
