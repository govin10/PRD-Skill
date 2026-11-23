import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';
import type { AppData, CheckOutcome, ScenarioKey, Transaction } from '../domain/types';
import { createInitialData } from '../services/seed';
import { loadData, saveData } from './persistence';

export type DataAction =
  | { type: 'setScenario'; scenario: ScenarioKey }
  | { type: 'setCheckOutcome'; outcome: CheckOutcome }
  | { type: 'toggleBalance' }
  | { type: 'addTransaction'; transaction: Transaction }
  | { type: 'replaceTransaction'; transaction: Transaction; balanceDelta: number }
  | { type: 'reset'; now?: Date };

/** Reducer murni agar mudah diuji. */
export function dataReducer(state: AppData, action: DataAction): AppData {
  switch (action.type) {
    case 'setScenario':
      return { ...state, scenario: action.scenario };
    case 'setCheckOutcome':
      return { ...state, checkOutcome: action.outcome };
    case 'toggleBalance':
      return { ...state, hideBalance: !state.hideBalance };
    case 'addTransaction': {
      const tx = action.transaction;
      const transactions = state.transactions.map((t) =>
        tx.retryOf && t.id === tx.retryOf ? { ...t, retriedBy: tx.id } : t // cegah transaksi ganda
      );
      return {
        ...state,
        balance: tx.status === 'success' ? state.balance - tx.amount : state.balance,
        transactions: [tx, ...transactions]
      };
    }
    case 'replaceTransaction':
      return {
        ...state,
        balance: state.balance + action.balanceDelta,
        transactions: state.transactions.map((t) => (t.id === action.transaction.id ? action.transaction : t))
      };
    case 'reset':
      return createInitialData(action.now);
  }
}

interface Ctx { data: AppData; dispatch: Dispatch<DataAction> }
const AppDataContext = createContext<Ctx | null>(null);

export function AppDataProvider({ children, initial }: { children: ReactNode; initial?: AppData }) {
  const [data, dispatch] = useReducer(dataReducer, undefined, () => initial ?? loadData() ?? createInitialData());
  useEffect(() => saveData(data), [data]);
  const value = useMemo(() => ({ data, dispatch }), [data]);
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): Ctx {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData harus dipakai di dalam AppDataProvider');
  return ctx;
}

export const useTransaction = (id: string | undefined): Transaction | undefined =>
  useAppData().data.transactions.find((t) => t.id === id);
