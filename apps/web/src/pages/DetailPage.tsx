import { Button } from '../components/ui/Button';
import { Note } from '../components/ui/Note';
import { Row, Rows } from '../components/ui/Rows';
import { StatusBadge } from '../components/ui/Badge';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { formatDateTime, formatTime, maskAccount, rupiah } from '../domain/format';
import { additionalInfo, canCheckStatus, hasIssue } from '../domain/rules';
import { useTransaction } from '../state/appData';
import { useFlow } from '../state/flow';
import { useNav } from '../state/navigation';

/** Halaman G – Detail transaksi (FR-04). */
export function DetailPage({ id }: { id: string }) {
  const tx = useTransaction(id);
  const nav = useNav();
  const flow = useFlow();
  if (!tx) return <Screen><p>Transaksi tidak ditemukan.</p></Screen>;

  const copyId = () => {
    const done = () => flow.showToast('ID transaksi disalin.');
    const fail = () => flow.showToast(`ID: ${tx.id} (salin manual)`);
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(tx.id).then(done, fail);
  };

  return (
    <>
      <Topbar title="Detail Transaksi" />
      <Screen>
        <Rows>
          <Row label="Status"><StatusBadge status={tx.status} /></Row>
          <Row label="Nominal"><b>{rupiah(tx.amount)}</b></Row>
          <Row label="Nama penerima">{tx.recipientName}</Row>
          <Row label="Bank tujuan">{tx.bank}</Row>
          <Row label="Nomor rekening">{maskAccount(tx.accountNumber)}</Row>
          <Row label="Tanggal & waktu">{formatDateTime(tx.createdAt)}</Row>
          <Row label="ID Transaksi">{tx.id}</Row>
          <Row label="Nomor referensi">{tx.ref}</Row>
          <Row label="Informasi tambahan">{additionalInfo(tx)}</Row>
          {tx.retryOf && <Row label="Percobaan ulang dari">{tx.retryOf}</Row>}
          {tx.checks > 0 && tx.lastCheckAt && <Row label="Pemeriksaan status">{tx.checks}× • terakhir {formatTime(tx.lastCheckAt)}</Row>}
        </Rows>
        {tx.status === 'processing' && <Note kind="warn" icon="alert">Jangan transfer ulang sebelum status dipastikan.</Note>}
        <div className="stack">
          {canCheckStatus(tx) && (
            <Button icon="refresh" loading={flow.checkingIds.includes(tx.id)} onClick={() => flow.checkStatus(tx.id)}>Periksa Status</Button>
          )}
          {hasIssue(tx) && <Button icon="info" onClick={() => nav.go({ name: 'issue', id: tx.id })}>Lihat informasi kendala</Button>}
          <Button variant="secondary" icon="copy" onClick={copyId}>Salin ID Transaksi</Button>
          {hasIssue(tx) && <Button variant="ghost" icon="help" onClick={() => nav.go({ name: 'help', txId: tx.id })}>Pusat Bantuan</Button>}
        </div>
      </Screen>
    </>
  );
}
