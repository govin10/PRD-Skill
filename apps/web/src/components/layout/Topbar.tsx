import { Icon } from '../ui/Icon';
import { useNav } from '../../state/navigation';

export function Topbar({ title, showBack = true }: { title: string; showBack?: boolean }) {
  const { back } = useNav();
  return (
    <header className="topbar">
      {showBack && (
        <button className="iconbtn" onClick={back} aria-label="Kembali">
          <Icon name="back" />
        </button>
      )}
      <h1>{title}</h1>
    </header>
  );
}
