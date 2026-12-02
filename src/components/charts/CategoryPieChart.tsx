import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategoryChartData } from '../../types';
import { useFormatCurrency } from '../../utils/formatters';

interface CategoryPieChartProps {
  data: CategoryChartData[];
  title?: string;
}

interface PieTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: CategoryChartData }>;
}

function CustomTooltip({ active, payload }: PieTooltipProps) {
  const formatCurrency = useFormatCurrency();
  if (active && payload && payload.length) {
    const { payload: item } = payload[0];
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {formatCurrency(item.value)}
        </p>
      </div>
    );
  }
  return null;
}

export default function CategoryPieChart({ data, title }: CategoryPieChartProps) {
  const formatCurrency = useFormatCurrency();
  const chartData = data.map((item, index) => ({ ...item, color: `var(--tone-${index % 7})` }));
  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (data.length === 0) {
    return (
      <div className="chart-empty">
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {title}
        </h3>
      )}
      <div className="relative">
        <ResponsiveContainer width="100%" height={205}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={88}
              paddingAngle={3}
              stroke="none"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className="text-xs text-gray-600 dark:text-gray-300">Total spent</span>
          <span className="max-w-28 truncate text-sm font-bold tabular-nums" title={formatCurrency(total)}>{formatCurrency(total)}</span>
        </div>
      </div>
      <ul className="mt-1 grid gap-2 text-sm">
        {chartData.map(({ name, value, color }) => (
          <li key={name + color} className="flex flex-wrap items-center justify-between gap-x-3 rounded-lg bg-gray-50 px-3 py-2 dark:bg-white/5">
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />{name}</span>
            <span className="tabular-nums">{formatCurrency(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
