import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Note } from '../components/ui/Note';
import { Row, Rows } from '../components/ui/Rows';
import { StatusBadge } from '../components/ui/Badge';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { formatDateTime, maskAccount } from '../domain/format';
import { useTransaction } from '../state/appData';
import { useNav } from '../state/navigation';

/** Layanan pelanggan (simulasi). Hanya data yang diperlukan disertakan (FR-07, NFR-05). Tidak ada pengiriman nyata. */
export function SupportPage({ txId }: { txId?: string }) {
  const tx = useTransaction(txId);
  const nav = useNav();
  const [sent, setSent] = useState(false);

  return (
    <>
      <Topbar title="Layanan Pelanggan" />
      <Screen>
        {sent ? (
          <>
            <div className="hero">
              <div className="hero__ring tone-ok"><Icon name="check" /></div>
              <h1>Laporan simulasi dibuat</h1>
              <p className="muted">Ini hanya simulasi. Tidak ada data yang dikirim ke pihak mana pun.</p>
            </div>
            <div className="stack"><Button onClick={() => nav.resetTo({ name: 'home' })}>Kembali ke Beranda</Button></div>
          </>
        ) : (
          <>
            <Note kind="info" icon="shield">Hanya data yang diperlukan yang disertakan dalam laporan. Nomor rekening tetap disamarkan.</Note>
            {tx ? (
              <Rows className="mt-12">
                <Row label="ID Transaksi">{tx.id}</Row>
                <Row label="Status"><StatusBadge status={tx.status} /></Row>
                <Row label="Waktu">{formatDateTime(tx.createdAt)}</Row>
                <Row label="Rekening">{maskAccount(tx.accountNumber)}</Row>
              </Rows>
            ) : (
              <div className="card muted mt-12">Tidak ada transaksi yang dilampirkan. Buka laporan dari Detail Transaksi untuk menyertakan ID transaksi.</div>
            )}
            <label className="field-label" htmlFor="msg">Pesan (opsional)</label>
            <textarea id="msg" className="input" rows={3} placeholder="Jelaskan kendala yang Anda alami" />
            <div className="stack"><Button onClick={() => setSent(true)}>Kirim laporan (simulasi)</Button></div>
          </>
        )}
      </Screen>
    </>
  );
}
