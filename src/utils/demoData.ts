import { format, subMonths } from 'date-fns';
import type { Transaction } from '../types';

export function createDemoTransactions(today = new Date()): Transaction[] {
  return Array.from({ length: 6 }, (_, index) => {
    const month = subMonths(today, 5 - index);
    const monthKey = format(month, 'yyyy-MM');
    const lastDay = index === 5 ? today.getDate() : 28;
    const entries = [
      ['inc-salary', 'Payroll deposit', 3800 + index * 115, 1],
      ['exp-bills', 'Apartment rent', 1450, 1],
      ['exp-food', 'Weekly groceries', 132.45 + index * 13, 4],
      ['exp-transport', 'Transit pass', 105, 6],
      ['exp-food', 'Farmers market', 78.2 + index * 9, 11],
      ['exp-entertainment', 'Dinner and a movie', 58 + index * 5, 15],
      ['exp-shopping', 'Home supplies', [92, 215, 135, 342, 125, 165][index], 18],
      ['exp-bills', 'Internet and electricity', 118 + index * 7, 21],
      ['exp-food', 'Grocery restock', 106.7, 24],
      ['inc-freelance', 'Design project', [320, 450, 180, 600, 240, 380][index], 27],
    ] as const;

    return entries.map<Transaction>(([category, description, amount, day], entry) => {
      const date = `${monthKey}-${String(Math.min(day, lastDay)).padStart(2, '0')}`;
      return {
        id: `financetrack-demo-${monthKey}-${entry}`,
        type: category.startsWith('inc-') ? 'income' : 'expense',
        category,
        description: `Demo · ${description}`,
        amount: Math.round(amount * 100) / 100,
        date,
        createdAt: `${date}T12:00:00.000Z`,
      };
    });
  }).flat();
}
