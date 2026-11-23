import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export function Note({ kind, icon, children }: { kind: 'info' | 'warn' | 'good' | 'error'; icon: IconName; children: ReactNode }) {
  return (
    <div className={`note note--${kind}`} role="note">
      <Icon name={icon} />
      <div>{children}</div>
    </div>
  );
}
