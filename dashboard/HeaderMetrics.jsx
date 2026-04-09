import { TrendingUp, TrendingDown, Target, BarChart3, Trophy } from 'lucide-react';

const MetricCard = ({ label, value, sub, subPositive, icon: Icon, accent }) => (
  <div className="bg-white rounded-2xl border border-border p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
    </div>
    {sub && (
      <div className="pt-1 border-t border-border">
        <p className={`text-xs font-medium ${subPositive ? 'text-emerald-600' : 'text-red-500'}`}>
          {subPositive ? '▲' : '▼'} {sub} vs prev period
        </p>
      </div>
    )}
  </div>
);

export default function HeaderMetrics({ record, winRate, units, roi }) {
  const unitsNum = parseFloat(units);
  const roiNum = parseFloat(roi);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="Record (W-L-P)"
        value={record}
        sub="2 more wins"
        subPositive={true}
        icon={Trophy}
        accent="bg-blue-50 text-blue-600"
      />
      <MetricCard
        label="Win Rate"
        value={winRate}
        sub="3.2% higher"
        subPositive={true}
        icon={Target}
        accent="bg-violet-50 text-violet-600"
      />
      <MetricCard
        label="Units P&L"
        value={`${unitsNum >= 0 ? '+' : ''}${units}u`}
        sub={`${Math.abs(unitsNum - 4.2).toFixed(1)}u ${unitsNum >= 4.2 ? 'more' : 'less'}`}
        subPositive={unitsNum >= 4.2}
        icon={unitsNum >= 0 ? TrendingUp : TrendingDown}
        accent={unitsNum >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
      />
      <MetricCard
        label="ROI"
        value={roi}
        sub="1.4% lower"
        subPositive={false}
        icon={BarChart3}
        accent={roiNum >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
      />
    </div>
  );
}