import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'transfer' }
  | { name: 'confirm' }
  | { name: 'pin' }
  | { name: 'result'; id: string }
  | { name: 'issue'; id: string }
  | { name: 'detail'; id: string }
  | { name: 'history' }
  | { name: 'help'; txId?: string }
  | { name: 'support'; txId?: string };

export type TabName = 'home' | 'history' | 'help';

interface Nav {
  route: Route;
  canGoBack: boolean;
  go: (route: Route) => void;
  back: () => void;
  replace: (route: Route) => void;
  resetTo: (...routes: Route[]) => void;
  tab: (name: TabName) => void;
}

const NavContext = createContext<Nav | null>(null);

/** Router berbasis tumpukan (stack) tanpa dependensi tambahan. Lihat docs/DECISIONS.md D-002. */
export function NavigationProvider({ children, initial = [{ name: 'home' }] }: { children: ReactNode; initial?: Route[] }) {
  const [stack, setStack] = useState<Route[]>(initial);
  const go = useCallback((r: Route) => setStack((s) => [...s, r]), []);
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []);
  const replace = useCallback((r: Route) => setStack((s) => [...s.slice(0, -1), r]), []);
  const resetTo = useCallback((...r: Route[]) => setStack(r), []);
  const tab = useCallback((name: TabName) => setStack([{ name }]), []);
  const value = useMemo<Nav>(
    () => ({ route: stack[stack.length - 1]!, canGoBack: stack.length > 1, go, back, replace, resetTo, tab }),
    [stack, go, back, replace, resetTo, tab]
  );
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav(): Nav {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav harus dipakai di dalam NavigationProvider');
  return ctx;
}
