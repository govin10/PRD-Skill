import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialData } from '../services/seed';
import { makeTx } from '../test/fixtures';
import { dataReducer } from './appData';
import { loadData, saveData } from './persistence';

describe('dataReducer', () => {
  const init = createInitialData(new Date('2026-11-23T01:00:00Z'));

  it('data awal memuat ketiga status (BR#1)', () => {
    expect(new Set(init.transactions.map((t) => t.status))).toEqual(new Set(['success', 'failed', 'processing']));
  });

  it('addTransaction Berhasil mengurangi saldo; Gagal/Diproses tidak', () => {
    const ok = dataReducer(init, { type: 'addTransaction', transaction: makeTx('success') });
    expect(ok.balance).toBe(init.balance - 100_000);
    const bad = dataReducer(init, { type: 'addTransaction', transaction: makeTx('failed_known') });
    expect(bad.balance).toBe(init.balance);
    const wait = dataReducer(init, { type: 'addTransaction', transaction: makeTx('processing') });
    expect(wait.balance).toBe(init.balance);
  });

  it('percobaan ulang menandai transaksi lama (cegah transaksi ganda)', () => {
    const failed = makeTx('failed_known', { id: 'OLD1' });
    const s1 = dataReducer(init, { type: 'addTransaction', transaction: failed });
    const s2 = dataReducer(s1, { type: 'addTransaction', transaction: makeTx('success', { id: 'NEW1', retryOf: 'OLD1' }) });
    expect(s2.transactions.find((t) => t.id === 'OLD1')?.retriedBy).toBe('NEW1');
  });

  it('reset mengembalikan data awal', () => {
    expect(dataReducer({ ...init, balance: 1 }, { type: 'reset', now: new Date('2026-11-23T01:00:00Z') }).balance).toBe(init.balance);
  });
});

describe('persistence', () => {
  beforeEach(() => window.localStorage.clear());
  it('menyimpan dan memuat ulang data', () => {
    const d = createInitialData();
    saveData(d);
    expect(loadData()?.balance).toBe(d.balance);
    expect(loadData()?.transactions).toHaveLength(d.transactions.length);
  });
  it('data rusak → null (tidak crash)', () => {
    window.localStorage.setItem('dana-transfer-recovery:prototype:v1', '{bukan json');
    expect(loadData()).toBeNull();
  });
});
