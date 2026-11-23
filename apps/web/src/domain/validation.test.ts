import { describe, expect, it } from 'vitest';
import { maskAccount } from './format';
import { validateTransfer } from './validation';

const ok = { bank: 'BCA', accountNumber: '1234567891', amount: '100000' };

describe('validateTransfer', () => {
  it('valid → tanpa error', () => expect(validateTransfer(ok, 2_000_000)).toEqual({}));
  it('semua kosong → tiga error', () => {
    expect(Object.keys(validateTransfer({ bank: '', accountNumber: '', amount: '' }, 1))).toEqual(['bank', 'accountNumber', 'amount']);
  });
  it('rekening < 10 / > 16 digit / non-angka', () => {
    expect(validateTransfer({ ...ok, accountNumber: '123' }, 1e9).accountNumber).toContain('10–16');
    expect(validateTransfer({ ...ok, accountNumber: '1'.repeat(17) }, 1e9).accountNumber).toContain('10–16');
    expect(validateTransfer({ ...ok, accountNumber: '12345abc67' }, 1e9).accountNumber).toContain('angka');
  });
  it('nominal minimum dan batas saldo', () => {
    expect(validateTransfer({ ...ok, amount: '9999' }, 1e9).amount).toContain('minimal');
    expect(validateTransfer({ ...ok, amount: '10000' }, 1e9).amount).toBeUndefined();
    expect(validateTransfer({ ...ok, amount: '5000000' }, 1_000_000).amount).toContain('Saldo tidak mencukupi');
  });
});

describe('maskAccount (NFR-05)', () => {
  it('menyamarkan digit tengah', () => expect(maskAccount('1234567891')).toBe('123••••891'));
});
