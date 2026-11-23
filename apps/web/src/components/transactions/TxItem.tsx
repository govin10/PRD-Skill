import { StatusBadge } from '../ui/Badge';
import { formatDateTime, rupiah } from '../../domain/format';
import type { Transaction } from '../../domain/types';

export function TxItem({ tx, onOpen }: { tx: Transaction; onOpen: (id: string) => void }) {
  return (
    <button className="tx" onClick={() => onOpen(tx.id)} data-testid="tx-item">
      <span className="tx__avatar" aria-hidden="true">{tx.recipientName[0]}</span>
      <span className="tx__main">
        <b>Transfer ke {tx.recipientName}</b>
        <span className="muted small">{tx.bank} • {formatDateTime(tx.createdAt)}</span>
      </span>
      <span className="tx__side">
        <b>{rupiah(tx.amount)}</b>
        <StatusBadge status={tx.status} />
      </span>
    </button>
  );
}
