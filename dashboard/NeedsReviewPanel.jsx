import { AlertTriangle, ChevronRight } from 'lucide-react';

export default function NeedsReviewPanel({ items }) {
  if (!items || items.length === 0) return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-5 h-full flex items-center justify-center">
      <p className="text-sm text-muted-foreground">No issues to review.</p>
    </div>
  );

  return (
    <div className="bg-card rounded-xl border border-amber-200 shadow-sm p-5 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-foreground">Action Required</h4>
          <p className="text-xs text-muted-foreground leading-tight">Pick results could not be auto-updated</p>
        </div>
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-bold shrink-0">
          {items.length}
        </span>
      </div>

      <div className="space-y-2">
        {items.map(item => (
          <div
            key={item.id}
            className="flex items-start gap-3 p-3 rounded-lg bg-amber-50/70 border border-amber-100 hover:bg-amber-50 transition-colors cursor-pointer group"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">{item.pick}</p>
              <p className="text-xs text-amber-700 mt-0.5 leading-snug">{item.reason}</p>
              <p className="text-xs text-muted-foreground mt-1">Tap to manually set result →</p>
            </div>
            <ChevronRight className="w-4 h-4 text-amber-400 group-hover:text-amber-600 transition-colors shrink-0 mt-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}