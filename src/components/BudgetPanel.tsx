import { useState, type CSSProperties, type FormEvent } from 'react';
import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { useCategoryStore } from '../stores/categoryStore';
import { usePreferenceStore } from '../stores/preferenceStore';
import type { Transaction } from '../types';
import { useFormatCurrency } from '../utils/formatters';
import Card, { CardHeader } from './ui/Card';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface BudgetPanelProps {
  transactions: Transaction[];
  monthLabel: string;
}

export default function BudgetPanel({ transactions, monthLabel }: BudgetPanelProps) {
  const categories = useCategoryStore((state) => state.categories).filter(({ type }) => type === 'expense');
  const { budgets, setBudgets, currency } = usePreferenceStore();
  const formatCurrency = useFormatCurrency();
  const [editing, setEditing] = useState(false);

  const spending = new Map<string, number>();
  for (const transaction of transactions) {
    if (transaction.type === 'expense') {
      const cents = Math.round(transaction.amount * 100);
      spending.set(transaction.category, (spending.get(transaction.category) ?? 0) + cents);
    }
  }
  const active = categories.filter(({ id }) => budgets[id] > 0);

  function saveBudgets(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const updated = { ...budgets };
    for (const { id } of categories) {
      const limit = Number(form.get(id));
      delete updated[id];
      if (limit > 0) updated[id] = limit;
    }
    setBudgets(updated);
    setEditing(false);
  }

  return (
    <Card className="min-w-0">
      <CardHeader title="Monthly budgets" subtitle={monthLabel} action={
        <Button variant="secondary" size="sm" onClick={() => setEditing(true)} leftIcon={<SlidersHorizontal size={14} />}>
          Edit limits
        </Button>
      } />
      {active.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-600 p-5 text-sm text-gray-600 dark:text-gray-300">
          Set a monthly limit for any expense category to track your spending.
        </div>
      ) : (
        <ul className="space-y-5">
          {active.map(({ id, name }, index) => {
            const limit = budgets[id];
            const spent = (spending.get(id) ?? 0) / 100;
            const over = spent > limit;
            return (
              <li key={id}>
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold">{name}</span>
                  <span className="text-gray-600 dark:text-gray-300 tabular-nums">{formatCurrency(spent)} / {formatCurrency(limit)}</span>
                </div>
                <progress className="budget-progress" style={{ '--progress-fill': over ? 'var(--tone-2)' : `var(--tone-${index % 7})` } as CSSProperties} aria-label={name + ' budget used'} value={Math.min(spent, limit)} max={limit} />
                {over && <p className="budget-over"><AlertTriangle size={13} /> Over budget by {formatCurrency(spent - limit)}</p>}
              </li>
            );
          })}
        </ul>
      )}
      <Modal isOpen={editing} onClose={() => setEditing(false)} title="Edit monthly budgets">
        <form onSubmit={saveBudgets} className="space-y-3">
          <p className="text-sm text-gray-600 dark:text-gray-300">Limits repeat each month. Clear a field to remove its limit.</p>
          {categories.map(({ id, name }) => (
            <label key={id} className="grid grid-cols-2 items-center gap-3 text-sm font-medium">
              {name} ({currency})
              <input className="input-field" name={id} type="number" min="0.01" max="999999999.99" step="0.01" defaultValue={budgets[id]} placeholder="No limit" />
            </label>
          ))}
          <Button type="submit" className="w-full">Save budgets</Button>
        </form>
      </Modal>
    </Card>
  );
}
