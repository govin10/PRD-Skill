import type { ReactNode } from 'react';

export function Rows({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card rows ${className}`}>{children}</div>;
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="row">
      <span>{label}</span>
      <span>{children}</span>
    </div>
  );
}
