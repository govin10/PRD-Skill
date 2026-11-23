import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';
import { Note } from '../components/ui/Note';
import { Screen } from '../components/layout/Screen';
import { CausePanel } from '../components/transactions/CausePanel';
import { TxActions } from '../components/transactions/TxActions';
import { TxSummary } from '../components/transactions/TxSummary';
import { rupiah } from '../domain/format';
import { STATUS_META, canRetry, hasIssue } from '../domain/rules';
import { useTransaction } from '../state/appData';
import { useNav } from '../state/navigation';

const MESSAGE = { success: 'berhasil', failed: 'tidak berhasil', processing: 'sedang diproses' } as const;

/** Halaman E – Hasil transaksi untuk tiga kondisi (Berhasil, Gagal, Sedang Diproses). */
export function ResultPage({ id }: { id: string }) {
  const tx = useTransaction(id);
  const nav = useNav();
  if (!tx) return <Screen><p>Transaksi tidak ditemukan.</p></Screen>;
  const meta = STATUS_META[tx.status];

  return (
    <Screen>
      <div className="hero">
        <div className={`hero__ring tone-${meta.tone}`}><Icon name={meta.icon} /></div>
        <h1>{meta.label}</h1>
        <div className="muted">Transfer ke {tx.recipientName} {MESSAGE[tx.status]}.</div>
        <div className="hero__amount">{rupiah(tx.amount)}</div>
      </div>

      <div role="status" aria-live="polite">
        {tx.status === 'processing' && (
          <Note kind="warn" icon="alert">
            <b>Status belum pasti.</b> Periksa status terlebih dahulu. Jangan transfer ulang agar tidak terjadi transaksi ganda.
          </Note>
        )}
        {tx.status === 'processing' && tx.checkNote && <Note kind="info" icon="info">{tx.checkNote}</Note>}
        {hasIssue(tx) && <div className="mt-12"><CausePanel tx={tx} /></div>}
        {tx.status === 'failed' && !canRetry(tx) && !tx.retriedBy && (
          <Note kind="info" icon="info">Opsi coba kembali tidak ditampilkan karena sistem belum memastikan bahwa pengulangan aman.</Note>
        )}
      </div>

      <div className="mt-12"><TxSummary tx={tx} /></div>
      <div className="stack">
        <TxActions tx={tx} />
        {hasIssue(tx) && (
          <Button variant="ghost" icon="help" onClick={() => nav.go({ name: 'help', txId: tx.id })}>Pusat Bantuan</Button>
        )}
        <Button variant={tx.status === 'success' ? 'primary' : 'ghost'} onClick={() => nav.resetTo({ name: 'home' })}>Kembali ke Beranda</Button>
      </div>
    </Screen>
  );
}
