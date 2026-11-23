import { Button } from '../components/ui/Button';
import { Note } from '../components/ui/Note';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { StatusBadge } from '../components/ui/Badge';
import { CausePanel } from '../components/transactions/CausePanel';
import { GuidanceList } from '../components/transactions/GuidanceList';
import { TxActions } from '../components/transactions/TxActions';
import { rupiah } from '../domain/format';
import { hasIssue } from '../domain/rules';
import { useTransaction } from '../state/appData';
import { useNav } from '../state/navigation';

/** Halaman F – Informasi Kendala: status, penjelasan, panduan, detail, bantuan. */
export function IssuePage({ id }: { id: string }) {
  const tx = useTransaction(id);
  const nav = useNav();
  if (!tx) return <Screen><p>Transaksi tidak ditemukan.</p></Screen>;

  return (
    <>
      <Topbar title="Informasi Kendala" />
      <Screen>
        <div className="issue__head">
          <div><div className="small muted">Status transaksi</div><StatusBadge status={tx.status} /></div>
          <div className="issue__amount"><div className="small muted">Nominal</div><b>{rupiah(tx.amount)}</b></div>
        </div>
        <h2>Apa yang terjadi</h2>
        <CausePanel tx={tx} />
        {tx.status === 'processing' && tx.checkNote && <Note kind="info" icon="info">{tx.checkNote}</Note>}
        {tx.retriedBy && <Note kind="info" icon="info">Transaksi ini sudah dicoba kembali. Lihat transaksi baru <b>{tx.retriedBy}</b> di Riwayat.</Note>}
        <GuidanceList tx={tx} />
        <div className="stack">
          <TxActions tx={tx} showGuide={false} />
          <Button variant="secondary" icon="history" onClick={() => nav.tab('history')}>Riwayat Transaksi</Button>
          {hasIssue(tx) && <Button variant="ghost" icon="help" onClick={() => nav.go({ name: 'help', txId: tx.id })}>Pusat Bantuan</Button>}
        </div>
      </Screen>
    </>
  );
}
