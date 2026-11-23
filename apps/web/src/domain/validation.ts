import type { TransferDraft, TransferErrors } from './types';

export const MIN_AMOUNT = 10_000;
export const ACCOUNT_MIN_LENGTH = 10;
export const ACCOUNT_MAX_LENGTH = 16;

/** Validasi form transfer (Halaman B). Mengembalikan objek kosong bila valid. */
export function validateTransfer(draft: TransferDraft, balance: number): TransferErrors {
  const errors: TransferErrors = {};
  if (!draft.bank) errors.bank = 'Pilih bank tujuan.';

  const acct = draft.accountNumber;
  if (!acct) errors.accountNumber = 'Nomor rekening wajib diisi.';
  else if (!/^\d+$/.test(acct)) errors.accountNumber = 'Nomor rekening hanya boleh berisi angka.';
  else if (acct.length < ACCOUNT_MIN_LENGTH || acct.length > ACCOUNT_MAX_LENGTH)
    errors.accountNumber = `Nomor rekening harus ${ACCOUNT_MIN_LENGTH}–${ACCOUNT_MAX_LENGTH} digit.`;

  const amount = Number(draft.amount);
  if (!draft.amount) errors.amount = 'Nominal transfer wajib diisi.';
  else if (amount < MIN_AMOUNT) errors.amount = 'Nominal minimal Rp10.000.';
  else if (amount > balance) errors.amount = 'Saldo tidak mencukupi untuk nominal ini.';

  return errors;
}

export const isValidAccountForLookup = (account: string): boolean =>
  /^\d+$/.test(account) && account.length >= ACCOUNT_MIN_LENGTH && account.length <= ACCOUNT_MAX_LENGTH;
