import { Icon } from './Icon';
import { STATUS_META } from '../../domain/rules';
import type { TxStatus } from '../../domain/types';

/** Status selalu ditampilkan dengan ikon + teks + warna (NFR-06). */
export function StatusBadge({ status }: { status: TxStatus }) {
  const m = STATUS_META[status];
  return (
    <span className={`badge tone-${m.tone}`}>
      <Icon name={m.icon} />
      {m.label}
    </span>
  );
}
