import { Note } from '../ui/Note';
import { causeView } from '../../domain/rules';
import type { Transaction } from '../../domain/types';

/** Penjelasan kendala. Hanya menampilkan penyebab yang terverifikasi (BR #9, #10). */
export function CausePanel({ tx }: { tx: Transaction }) {
  if (tx.status === 'success') {
    return <Note kind="good" icon="check">Transaksi ini berhasil. Tidak ada kendala yang perlu ditangani.</Note>;
  }
  const c = causeView(tx);
  return (
    <div className="card" data-testid="cause-panel">
      <div className="small muted">Informasi dari sistem</div>
      <p className="cause__text">{c.text}</p>
      {c.verified ? (
        <span className="small muted">Sumber: {c.source}</span>
      ) : (
        <p className="small muted cause__note">Kami tidak menampilkan dugaan penyebab yang belum terbukti.</p>
      )}
    </div>
  );
}
