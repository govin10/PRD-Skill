import { Button } from '../ui/Button';
import { canCheckStatus, canRetry, hasIssue } from '../../domain/rules';
import type { Transaction } from '../../domain/types';
import { useFlow } from '../../state/flow';
import { useNav } from '../../state/navigation';

interface Props {
  tx: Transaction;
  /** Tampilkan tombol menuju halaman Informasi Kendala. */
  showGuide?: boolean;
  showDetail?: boolean;
}

/**
 * Aksi pemulihan sesuai status. Seluruh gating tombol berasal dari domain/rules:
 *  - Periksa Status: hanya Sedang Diproses (BR #4)
 *  - Coba Kembali: hanya Gagal pasti + aman + belum diulang (BR #5)
 *  - Tidak pernah ada tombol transfer ulang untuk Sedang Diproses (BR #3)
 */
export function TxActions({ tx, showGuide = true, showDetail = true }: Props) {
  const nav = useNav();
  const flow = useFlow();
  const retry = canRetry(tx);
  const checking = flow.checkingIds.includes(tx.id);
  const guideVariant = retry || canCheckStatus(tx) ? 'secondary' : 'primary';

  return (
    <>
      {canCheckStatus(tx) && (
        <Button icon="refresh" loading={checking} onClick={() => flow.checkStatus(tx.id)}>Periksa Status</Button>
      )}
      {retry && <Button icon="refresh" onClick={() => flow.startRetry(tx)}>Coba Kembali</Button>}
      {showGuide && hasIssue(tx) && (
        <Button variant={guideVariant} icon="info" onClick={() => nav.go({ name: 'issue', id: tx.id })}>
          Lihat penjelasan &amp; panduan
        </Button>
      )}
      {showDetail && (
        <Button variant="secondary" icon="list" onClick={() => nav.go({ name: 'detail', id: tx.id })}>Detail Transaksi</Button>
      )}
    </>
  );
}
