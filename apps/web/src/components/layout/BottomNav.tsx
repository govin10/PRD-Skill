import { Icon, type IconName } from '../ui/Icon';
import { useNav, type TabName } from '../../state/navigation';

const ITEMS: { name: TabName; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Beranda', icon: 'home' },
  { name: 'history', label: 'Riwayat', icon: 'history' },
  { name: 'help', label: 'Bantuan', icon: 'help' }
];

export function BottomNav({ current }: { current: TabName }) {
  const { tab } = useNav();
  return (
    <nav className="nav" aria-label="Navigasi utama">
      {ITEMS.map((i) => (
        <button key={i.name} onClick={() => tab(i.name)} aria-current={current === i.name ? 'page' : undefined}>
          <Icon name={i.icon} />
          {i.label}
        </button>
      ))}
    </nav>
  );
}
