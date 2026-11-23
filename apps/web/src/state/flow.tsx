import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Transaction, TransferDraft } from '../domain/types';
import { canRetry } from '../domain/rules';
import { applyStatusCheck, buildTransaction, delay, timing } from '../services/transferService';
import { useAppData } from './appData';
import { useNav } from './navigation';

const EMPTY_DRAFT: TransferDraft = { bank: '', accountNumber: '', amount: '' };

interface Flow {
  draft: TransferDraft;
  setDraft: (d: TransferDraft) => void;
  /** ID transaksi gagal yang sedang diulang (FR-06), atau null. */
  retryOf: string | null;
  startNewTransfer: () => void;
  startRetry: (tx: Transaction) => void;
  /** 'send' | 'wait' saat transfer sedang dikirim; null jika tidak. */
  busy: 'send' | 'wait' | null;
  submitTransfer: () => Promise<void>;
  checkingIds: string[];
  checkStatus: (id: string) => Promise<void>;
  toast: string | null;
  showToast: (msg: string) => void;
}

const FlowContext = createContext<Flow | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const { data, dispatch } = useAppData();
  const nav = useNav();
  const [draft, setDraft] = useState<TransferDraft>(EMPTY_DRAFT);
  const [retryOf, setRetryOf] = useState<string | null>(null);
  const [busy, setBusy] = useState<'send' | 'wait' | null>(null);
  const [checkingIds, setCheckingIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Ref agar fungsi async selalu membaca data terbaru.
  const dataRef = useRef(data);
  dataRef.current = data;
  const busyRef = useRef(false);
  const checkingRef = useRef<Set<string>>(new Set());
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), timing.toastMs);
  }, []);

  const startNewTransfer = useCallback(() => { setDraft(EMPTY_DRAFT); setRetryOf(null); }, []);

  const startRetry = useCallback((tx: Transaction) => {
    // BR #6: hanya bila pasti gagal, aman diulang, dan belum pernah diulang.
    if (!canRetry(tx)) { showToast('Coba kembali tidak tersedia untuk transaksi ini.'); return; }
    setDraft({ bank: tx.bank, accountNumber: tx.accountNumber, amount: String(tx.amount) });
    setRetryOf(tx.id);
    nav.go({ name: 'confirm' });
  }, [nav, showToast]);

  const submitTransfer = useCallback(async () => {
    if (busyRef.current) return; // cegah pengiriman ganda (NFR-04)
    busyRef.current = true;
    const { scenario } = dataRef.current;
    setBusy(scenario === 'processing' ? 'wait' : 'send');
    await delay(scenario === 'processing' ? timing.waitMs : timing.submitMs);
    const tx = buildTransaction({
      bank: draft.bank, accountNumber: draft.accountNumber, amount: Number(draft.amount),
      scenario, now: new Date(), retryOf
    });
    dispatch({ type: 'addTransaction', transaction: tx });
    setDraft(EMPTY_DRAFT); setRetryOf(null);
    busyRef.current = false; setBusy(null);
    nav.resetTo({ name: 'home' }, { name: 'result', id: tx.id });
  }, [draft, retryOf, dispatch, nav]);

  const checkStatus = useCallback(async (id: string) => {
    const tx = dataRef.current.transactions.find((t) => t.id === id);
    if (!tx || tx.status !== 'processing' || checkingRef.current.has(id)) return;
    checkingRef.current.add(id);
    setCheckingIds([...checkingRef.current]);
    await delay(timing.checkMs);
    const outcome = dataRef.current.checkOutcome;
    const latest = dataRef.current.transactions.find((t) => t.id === id) ?? tx;
    const { transaction, balanceDelta } = applyStatusCheck(latest, outcome, new Date());
    dispatch({ type: 'replaceTransaction', transaction, balanceDelta });
    checkingRef.current.delete(id);
    setCheckingIds([...checkingRef.current]);
    showToast({ success: 'Status diperbarui: Berhasil.', failed: 'Status diperbarui: Gagal.', still: 'Status masih Sedang Diproses.' }[outcome]);
  }, [dispatch, showToast]);

  const value = useMemo<Flow>(
    () => ({ draft, setDraft, retryOf, startNewTransfer, startRetry, busy, submitTransfer, checkingIds, checkStatus, toast, showToast }),
    [draft, retryOf, startNewTransfer, startRetry, busy, submitTransfer, checkingIds, checkStatus, toast, showToast]
  );
  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}

export function useFlow(): Flow {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error('useFlow harus dipakai di dalam FlowProvider');
  return ctx;
}
