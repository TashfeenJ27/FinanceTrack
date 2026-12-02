import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import type { MonthlyChartData } from '../../types';
import { useFormatCurrency } from '../../utils/formatters';

interface MonthlyBarChartProps {
  data: MonthlyChartData[];
  title?: string;
}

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
            {entry.dataKey === 'income' ? 'Income' : 'Expense'}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function MonthlyBarChart({ data, title }: MonthlyBarChartProps) {
  const formatAxis = useFormatCurrency(true);
  if (data.length === 0) {
    return (
      <div className="chart-empty">
        <p>No data available</p>
      </div>
    );
  }

  // Format month labels
  const formattedData = data.map((item) => ({
    ...item,
    monthLabel: format(parseISO(`${item.month}-01`), 'MMM', { locale: enUS }),
  }));

  return (
    <div>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={formattedData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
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
          <Legend
            formatter={(value) => (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {value === 'income' ? 'Income' : 'Expense'}
              </span>
            )}
          />
          <Bar dataKey="income" name="income" fill="var(--tone-0)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="expense" fill="var(--tone-2)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
