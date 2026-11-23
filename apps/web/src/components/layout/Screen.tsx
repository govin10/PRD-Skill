import { useEffect, useRef, type ReactNode } from 'react';

/** Area gulir utama. Memindahkan fokus ke area ini saat halaman berganti (aksesibilitas). */
export function Screen({ children, className = '', focus = true }: { children: ReactNode; className?: string; focus?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (focus) ref.current?.focus({ preventScroll: true }); }, [focus]);
  return (
    <div className={`screen ${className}`} tabIndex={-1} ref={ref}>
      {children}
    </div>
  );
}
