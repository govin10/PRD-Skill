import { useState } from 'react';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { BottomNav } from '../components/layout/BottomNav';
import { TxItem } from '../components/transactions/TxItem';
import type { TxStatus } from '../domain/types';
import { useAppData } from '../state/appData';
import { useNav } from '../state/navigation';

type Filter = 'all' | TxStatus;
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'success', label: 'Berhasil' },
  { key: 'failed', label: 'Gagal' },
  { key: 'processing', label: 'Sedang diproses' }
];

/** Halaman H – Riwayat transaksi dengan filter status. */
export function HistoryPage() {
  const { data } = useAppData();
  const nav = useNav();
  const [filter, setFilter] = useState<Filter>('all');
  const list = data.transactions.filter((t) => filter === 'all' || t.status === filter);

  return (
    <>
      <Topbar title="Riwayat Transaksi" showBack={false} />
      <Screen>
        <div className="chips" role="group" aria-label="Filter status">
          {FILTERS.map((f) => (
            <button key={f.key} className="chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>
        {list.length ? (
          list.map((t) => <TxItem key={t.id} tx={t} onOpen={(id) => nav.go({ name: 'detail', id })} />)
        ) : (
          <div className="card muted center">Tidak ada transaksi dengan status ini.</div>
        )}
      </Screen>
      <BottomNav current="history" />
    </>
  );
}
