import { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDateLabel(dateStr) {
  const [, m, d] = dateStr.split('-');
  return `${MONTH_NAMES[parseInt(m) - 1]} ${parseInt(d)}`;
}

function formatMonthLabel(ym) {
  const [, m] = ym.split('-');
  return MONTH_NAMES[parseInt(m) - 1];
}

function computeDaily(picks) {
  const byDate = {};
  picks.filter(p => p.result !== 'Pending').forEach(p => {
    byDate[p.date] = (byDate[p.date] || 0) + p.pnl;
  });
  return Object.entries(byDate)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, pnl]) => ({ date: formatDateLabel(date), pnl: parseFloat(pnl.toFixed(2)) }));
}

function computeMonthly(picks) {
  const byMonth = {};
  picks.filter(p => p.result !== 'Pending').forEach(p => {
    const ym = p.date.slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + p.pnl;
  });
  return Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([ym, pnl]) => ({ date: formatMonthLabel(ym), pnl: parseFloat(pnl.toFixed(2)) }));
}

const CustomTooltip = ({ active, payload, label, cumulative }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className={`font-mono font-bold ${val >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
        {val > 0 ? '+' : ''}{Number(val).toFixed(2)}u {cumulative ? '(cumulative)' : ''}
      </p>
    </div>
  );
};

export default function PnLChart({ picks }) {
  const [period, setPeriod] = useState('daily');
  const [chartType, setChartType] = useState('bar');

  const rawData = period === 'daily' ? computeDaily(picks) : computeMonthly(picks);

  const cumulativeData = rawData.reduce((acc, d, i) => {
    const prev = i === 0 ? 0 : acc[i - 1].cumPnl;
    acc.push({ ...d, cumPnl: parseFloat((prev + d.pnl).toFixed(2)) });
    return acc;
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm p-5 flex flex-col h-full">
      <h4 className="text-sm font-semibold text-foreground mb-4">Profit and Loss</h4>

      <div className="flex-1 w-full" style={{ minHeight: 0 }}>
        {chartType === 'bar' ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rawData} barCategoryGap="30%" margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-inter)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-inter)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `${v > 0 ? '+' : ''}${v}`}
              />
              <ReferenceLine y={0} stroke="hsl(var(--border))" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--secondary))' }} />
              <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
                {rawData.map((d, i) => (
                  <Cell key={i} fill={d.pnl >= 0 ? 'rgb(16,185,129)' : 'rgb(239,68,68)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cumulativeData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-inter)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-inter)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `${v > 0 ? '+' : ''}${v}`}
              />
              <ReferenceLine y={0} stroke="hsl(var(--border))" strokeDasharray="4 3" />
              <Tooltip content={<CustomTooltip cumulative />} cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1 }} />
              <Line
                type="monotone"
                dataKey="cumPnl"
                stroke="rgb(16,185,129)"
                strokeWidth={2}
                dot={{ r: 3, fill: 'rgb(16,185,129)', stroke: 'white', strokeWidth: 2 }}
                activeDot={{ r: 5, stroke: 'white', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/60">
        <div className="flex gap-1 bg-secondary/70 rounded-lg p-1 border border-border/50">
          <button
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all ${chartType === 'bar' ? 'bg-card text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <BarChart3 className="w-3 h-3" /> Bar
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all ${chartType === 'line' ? 'bg-card text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <TrendingUp className="w-3 h-3" /> Line
          </button>
        </div>
        <div className="flex gap-1 bg-secondary/70 rounded-lg p-1 border border-border/50">
          {['daily', 'monthly'].map(v => (
            <button
              key={v}
              onClick={() => setPeriod(v)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all capitalize ${period === v ? 'bg-card text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
