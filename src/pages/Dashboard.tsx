import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowRight, ArrowUpRight, FlaskConical, PieChart, Plus, Wallet } from 'lucide-react';
import { useTransactionStore } from '../stores/transactionStore';
import { usePreferenceStore } from '../stores/preferenceStore';
import { formatDate, getCurrentDate, useFormatCurrency } from '../utils/formatters';
import Card, { CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import ConfirmModal from '../components/ui/ConfirmModal';
import BudgetPanel from '../components/BudgetPanel';
import { TransactionForm, TransactionList } from '../components/transactions';
import { CategoryPieChart, ExpenseChart } from '../components/charts';

export default function Dashboard() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoStatus, setDemoStatus] = useState('');
  const { transactions, getSummary, getRecentTransactions, getCategoryChartData, getMonthlyChartData, deleteTransaction, loadDemoTransactions } = useTransactionStore();
  const formatCurrency = useFormatCurrency();
  const today = getCurrentDate();
  const month = today.slice(0, 7);
  const monthLabel = formatDate(month + '-01', 'MMMM yyyy');
  const currentTransactions = transactions.filter(({ date }) => date.slice(0, 7) === month);
  const summary = getSummary();
  const monthly = getSummary(currentTransactions);
  const savingsRate = monthly.totalIncome > 0
    ? new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 }).format(monthly.balance / monthly.totalIncome)
    : null;
  const stats = [
    { label: 'Total balance', value: formatCurrency(summary.balance), detail: 'Across all transactions', icon: Wallet },
    { label: 'Income', value: formatCurrency(monthly.totalIncome), detail: monthLabel, icon: ArrowDownLeft },
    { label: 'Expenses', value: formatCurrency(monthly.totalExpense), detail: monthLabel, icon: ArrowUpRight },
    { label: 'Savings rate', value: savingsRate ?? '?', detail: savingsRate ? monthLabel : 'No income this month', icon: PieChart },
  ];

  function loadDemo() {
    const count = loadDemoTransactions();
    const { budgets, setBudgets } = usePreferenceStore.getState();
    if (count && Object.keys(budgets).length === 0) {
      setBudgets({ 'exp-food': 350, 'exp-transport': 160, 'exp-bills': 1750, 'exp-shopping': 220 });
    }
    setDemoStatus(count ? `Added ${count} demo transactions.` : 'Demo transactions are already loaded.');
    setIsDemoOpen(false);
  }

  return (
    <div className="dashboard">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="page-title">Financial overview</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{monthLabel}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" leftIcon={<FlaskConical size={16} />} onClick={() => setIsDemoOpen(true)}>Load demo data</Button>
          <Button leftIcon={<Plus size={17} />} onClick={() => setIsFormOpen(true)}>New transaction</Button>
        </div>
      </div>
      <p role="status" className={demoStatus ? 'text-sm text-primary-700 dark:text-primary-300' : 'sr-only'}>{demoStatus}</p>

      <div className="summary-grid">
        {stats.map(({ label, value, detail, icon: Icon }, index) => (
          <Card key={label} padding="none" className={index === 0 ? 'balance-card' : 'metric-card'}>
            <span className="metric-icon" data-tone={index}><Icon size={21} aria-hidden="true" /></span>
            <div className="metric-content">
              <p className="metric-label">{label}</p>
              <p className="metric-value">{value}</p>
              <p className="metric-detail">{detail}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="dashboard-grid">
        <Card className="min-w-0">
          <CardHeader title="Cash flow" subtitle="Income and expenses across recent months" />
          <ExpenseChart data={getMonthlyChartData()} />
        </Card>
        <Card className="min-w-0">
          <CardHeader title="Spending breakdown" subtitle={monthLabel} />
          <CategoryPieChart data={getCategoryChartData('expense', currentTransactions)} />
        </Card>
        <Card className="min-w-0">
          <CardHeader title="Recent activity" subtitle={`${transactions.length} transactions recorded`} action={
            <Link to="/transactions" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-primary-700 hover:bg-primary-50 dark:text-primary-300 dark:hover:bg-primary-900/30">
              View all <ArrowRight size={14} />
            </Link>
          } />
          <TransactionList transactions={getRecentTransactions(5)} onDelete={deleteTransaction} emptyMessage="No transactions added yet" />
        </Card>
        <BudgetPanel transactions={currentTransactions} monthLabel={monthLabel} />
      </div>
      <TransactionForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <ConfirmModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} onConfirm={loadDemo} title="Load demo data?"
        message="Add labeled sample transactions from the last six months and sample budget limits if you have none. Existing transactions and limits are kept."
        confirmText="Load demo data" variant="info" />
    </div>
  );
}
