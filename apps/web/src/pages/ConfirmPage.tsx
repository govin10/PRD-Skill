import { Button } from '../components/ui/Button';
import { Note } from '../components/ui/Note';
import { Row, Rows } from '../components/ui/Rows';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { dummyRecipientName, maskAccount, rupiah } from '../domain/format';
import { useFlow } from '../state/flow';
import { useNav } from '../state/navigation';

/** Halaman C – Konfirmasi. Pada percobaan ulang (FR-06) data ditampilkan untuk diperiksa. */
export function ConfirmPage() {
  const { draft, retryOf } = useFlow();
  const nav = useNav();
  return (
    <>
      <Topbar title="Konfirmasi Transfer" />
      <Screen>
        {retryOf && (
          <Note kind="info" icon="info">
            Ini percobaan ulang dari transaksi <b>{retryOf}</b> yang telah dipastikan gagal.{' '}
            <b>Periksa kembali rekening tujuan dan nominal</b> sebelum konfirmasi.
          </Note>
        )}
        <Rows className={retryOf ? 'mt-12' : ''}>
          <Row label="Nama penerima">{dummyRecipientName(draft.accountNumber)}</Row>
          <Row label="Bank">{draft.bank}</Row>
          <Row label="Nomor rekening">{maskAccount(draft.accountNumber)}</Row>
          <Row label="Nominal"><b>{rupiah(Number(draft.amount))}</b></Row>
        </Rows>
        <Note kind="info" icon="shield">Anda akan diminta memasukkan PIN pada langkah berikutnya (simulasi).</Note>
        <div className="stack">
          <Button onClick={() => nav.go({ name: 'pin' })}>Konfirmasi</Button>
          <Button variant="secondary" onClick={nav.back}>Ubah data</Button>
        </div>
      </Screen>
    </>
  );
}
