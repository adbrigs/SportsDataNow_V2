import { Layers, Zap } from 'lucide-react';

const BreakdownGroup = ({ title, icon: Icon, data }) => (
  <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
    <div className="flex items-center gap-2 mb-4">
      <Icon className="w-4 h-4 text-muted-foreground" />
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
    </div>
    <div className="space-y-3">
      {data.map(item => {
        const rate = parseFloat(item.rate);
        return (
          <div key={item.name} className="flex items-center gap-3">
            <span className="text-xs font-semibold w-20 shrink-0 whitespace-nowrap text-muted-foreground">{item.name}</span>
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${rate >= 55 ? 'bg-emerald-500' : rate >= 45 ? 'bg-amber-400' : 'bg-red-500'}`}
                style={{ width: `${Math.max(rate, 4)}%` }}
              />
            </div>
            <span className="text-xs font-mono font-semibold w-12 text-right text-foreground">{item.rate}%</span>
            <span className="text-xs text-muted-foreground w-10 text-right">{item.wins}-{item.total - item.wins}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export default function BreakdownCards({ bySport, byType }) {
  return (
    <div className="flex flex-col gap-4">
      <BreakdownGroup title="By Sport" icon={Layers} data={bySport} />
      <BreakdownGroup title="By Bet Type" icon={Zap} data={byType} />
    </div>
  );
}