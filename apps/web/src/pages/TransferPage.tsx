import { useState, type FormEvent } from 'react';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { BANKS, dummyRecipientName, rupiah } from '../domain/format';
import { isValidAccountForLookup, validateTransfer } from '../domain/validation';
import type { TransferErrors } from '../domain/types';
import { useAppData } from '../state/appData';
import { useFlow } from '../state/flow';
import { useNav } from '../state/navigation';

const QUICK_AMOUNTS = [50_000, 100_000, 500_000];

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <div className="field-error" id={id} role="alert">
      {message && (<><Icon name="alert" /><span>{message}</span></>)}
    </div>
  );
}

/** Halaman B – Transfer: input rekening, nominal, validasi, lanjutkan. */
export function TransferPage() {
  const { data } = useAppData();
  const { draft, setDraft } = useFlow();
  const nav = useNav();
  const [errors, setErrors] = useState<TransferErrors>({});

  // Setelah ada error, validasi ulang saat input berubah agar umpan balik langsung hilang.
  const update = (next: typeof draft, field: keyof typeof draft) => {
    setDraft(next);
    if (errors[field] !== undefined) {
      const fresh = validateTransfer(next, data.balance);
      setErrors((e) => ({ ...e, [field]: fresh[field] }));
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateTransfer(draft, data.balance);
    setErrors(found);
    const first = (['bank', 'accountNumber', 'amount'] as const).find((k) => found[k]);
    if (first) { document.getElementById(first)?.focus(); return; }
    nav.go({ name: 'confirm' });
  };

  return (
    <>
      <Topbar title="Transfer ke Rekening Bank" />
      <Screen focus={false}>
        <form onSubmit={onSubmit} noValidate aria-label="Form transfer bank">
          <label className="field-label field-label--first" htmlFor="bank">Bank tujuan</label>
          <select id="bank" className="input" value={draft.bank} aria-describedby="e-bank" aria-invalid={!!errors.bank}
            onChange={(e) => update({ ...draft, bank: e.target.value }, 'bank')}>
            <option value="">Pilih bank</option>
            {BANKS.map((b) => <option key={b}>{b}</option>)}
          </select>
          <FieldError id="e-bank" message={errors.bank} />

          <label className="field-label" htmlFor="accountNumber">Nomor rekening</label>
          <input id="accountNumber" className="input" inputMode="numeric" autoComplete="off" maxLength={16}
            placeholder="10–16 digit" value={draft.accountNumber} aria-describedby="e-accountNumber" aria-invalid={!!errors.accountNumber}
            onChange={(e) => update({ ...draft, accountNumber: e.target.value.replace(/\D/g, '').slice(0, 16) }, 'accountNumber')} />
          <FieldError id="e-accountNumber" message={errors.accountNumber} />
          {isValidAccountForLookup(draft.accountNumber) && (
            <div className="recipient-preview"><Icon name="check" /><span>{dummyRecipientName(draft.accountNumber)} (data dummy)</span></div>
          )}

          <label className="field-label" htmlFor="amount">Nominal transfer</label>
          <input id="amount" className="input" inputMode="numeric" autoComplete="off" placeholder="Minimal Rp10.000"
            value={draft.amount ? Number(draft.amount).toLocaleString('id-ID') : ''} aria-describedby="e-amount h-amount" aria-invalid={!!errors.amount}
            onChange={(e) => update({ ...draft, amount: e.target.value.replace(/\D/g, '').slice(0, 10) }, 'amount')} />
          <div className="hint" id="h-amount">Saldo tersedia (simulasi): {rupiah(data.balance)}</div>
          <FieldError id="e-amount" message={errors.amount} />
          <div className="quick">
            {QUICK_AMOUNTS.map((v) => (
              <button type="button" key={v} className="chip" onClick={() => update({ ...draft, amount: String(v) }, 'amount')}>{rupiah(v)}</button>
            ))}
          </div>
          <div className="stack"><Button type="submit">Lanjutkan</Button></div>
        </form>
      </Screen>
    </>
  );
}
