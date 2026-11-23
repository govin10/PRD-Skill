import { Icon, type IconName } from '../components/ui/Icon';
import { Screen } from '../components/layout/Screen';
import { BottomNav } from '../components/layout/BottomNav';
import { TxItem } from '../components/transactions/TxItem';
import { rupiah } from '../domain/format';
import { useAppData } from '../state/appData';
import { useFlow } from '../state/flow';
import { useNav } from '../state/navigation';

export function HomePage() {
  const { data, dispatch } = useAppData();
  const nav = useNav();
  const flow = useFlow();

  const menu: { label: string; icon: IconName; onClick: () => void }[] = [
    { label: 'Transfer Bank', icon: 'bank', onClick: () => { flow.startNewTransfer(); nav.go({ name: 'transfer' }); } },
    { label: 'Riwayat', icon: 'history', onClick: () => nav.tab('history') },
    { label: 'Pusat Bantuan', icon: 'help', onClick: () => nav.tab('help') }
  ];

  return (
    <>
      <Screen className="screen--flush">
        <div className="home__head">
          <div className="home__top">
            <span className="brand">DANA <span className="brand__sub">konsep</span></span>
            <span className="tag">Prototipe • bukan produk resmi</span>
          </div>
        </div>
        <div className="balance">
          <div className="balance__label">
            <span>Saldo (simulasi)</span>
            <button className="iconbtn iconbtn--sm" onClick={() => dispatch({ type: 'toggleBalance' })}
              aria-label={data.hideBalance ? 'Tampilkan saldo' : 'Sembunyikan saldo'}>
              <Icon name={data.hideBalance ? 'eyeoff' : 'eye'} />
            </button>
          </div>
          <div className="balance__value" aria-live="polite">{data.hideBalance ? 'Rp••••••' : rupiah(data.balance)}</div>
        </div>
        <div className="home__body">
          <div className="menu">
            {menu.map((m) => (
              <button key={m.label} onClick={m.onClick}>
                <span className="menu__icon"><Icon name={m.icon} /></span>
                {m.label}
              </button>
            ))}
          </div>
          <div className="section-head">
            <h2>Transaksi terakhir</h2>
            <button className="link" onClick={() => nav.tab('history')}>Lihat semua</button>
          </div>
          {data.transactions.slice(0, 3).map((t) => (
            <TxItem key={t.id} tx={t} onOpen={(id) => nav.go({ name: 'detail', id })} />
          ))}
        </div>
      </Screen>
      <BottomNav current="home" />
    </>
  );
}
