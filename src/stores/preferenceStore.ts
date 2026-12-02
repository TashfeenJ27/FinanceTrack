import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type DisplayCurrency = 'CAD' | 'USD';

interface Preferences {
  currency: DisplayCurrency;
  setCurrency: (currency: DisplayCurrency) => void;
  budgets: Record<string, number>;
  setBudgets: (budgets: Record<string, number>) => void;
}

export const usePreferenceStore = create<Preferences>()(
  persist(
    (set) => ({
      currency: 'USD',
      setCurrency: (currency) => set({ currency }),
      budgets: {},
      setBudgets: (budgets) => set({ budgets }),
    }),
    { name: 'financetrack-preferences' }
  )
);
