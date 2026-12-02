import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import type { MonthlyChartData } from '../../types';
import { useFormatCurrency } from '../../utils/formatters';

interface ExpenseChartProps {
  data: MonthlyChartData[];
  title?: string;
}

const SERIES_LABELS: Record<string, string> = {
  income: 'Income',
  expense: 'Expense',
  balance: 'Balance',
};

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const formatCurrency = useFormatCurrency();
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
            <span className="size-2 rounded-full" style={{ backgroundColor: entry.color }} />
            {SERIES_LABELS[entry.dataKey] || entry.dataKey}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function ExpenseChart({ data, title }: ExpenseChartProps) {
  const formatAxis = useFormatCurrency(true);
  if (data.length === 0) {
    return (
      <div className="chart-empty">
        <p>No data available</p>
      </div>
    );
  }

  // Format month labels and calculate balance
  const formattedData = data.map((item) => ({
    ...item,
    monthLabel: format(parseISO(`${item.month}-01`), 'MMM', { locale: enUS }),
    balance: item.income - item.expense,
  }));

  return (
    <div>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={formattedData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <defs>
            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--tone-0)" stopOpacity={0.45} />
              <stop offset="95%" stopColor="var(--tone-0)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--tone-2)" stopOpacity={0.45} />
              <stop offset="95%" stopColor="var(--tone-2)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="4 4" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis
            dataKey="monthLabel"
            tick={{ fill: 'var(--chart-ink)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis width={68}
            tick={{ fill: 'var(--chart-ink)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatAxis}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" formatter={(value) => <span className="text-sm text-gray-600 dark:text-gray-300">{SERIES_LABELS[value]}</span>} />
          <Area
            type="monotone"
            dataKey="income"
            stroke="var(--tone-0)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorIncome)"
          />
          <Area
            type="monotone"
            dataKey="expense"
            stroke="var(--tone-2)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorExpense)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
