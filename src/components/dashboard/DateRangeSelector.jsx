import { useState } from 'react';
import { Calendar } from 'lucide-react';

const BASE_OPTIONS = ['7d', '30d', 'Custom'];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function fmtDate(dateStr) {
  if (!dateStr) return '';
  const [, m, d] = dateStr.split('-');
  return `${MONTHS[parseInt(m) - 1]} ${parseInt(d)}`;
}

export default function DateRangeSelector({ selected, onChange }) {
  const [showPicker, setShowPicker] = useState(false);
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [appliedFrom, setAppliedFrom] = useState('');
  const [appliedTo, setAppliedTo] = useState('');

  const isCustomActive = selected.includes('→') || selected === 'Custom';

  const handleSelect = (opt) => {
    if (opt === 'Custom') {
      setShowPicker(true);
      onChange('Custom');
    } else {
      setShowPicker(false);
      onChange(opt);
    }
  };

  const handleCustomApply = () => {
    if (customFrom && customTo) {
      setAppliedFrom(customFrom);
      setAppliedTo(customTo);
      onChange(`${customFrom} → ${customTo}`);
      setShowPicker(false);
    }
  };

  const handleCustomClick = () => {
    setShowPicker(v => !v);
    onChange('Custom');
  };

  return (
    <div className="flex flex-col gap-2 items-end">
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <div className="flex gap-1 bg-secondary/70 rounded-lg p-1 border border-border/50">
          {BASE_OPTIONS.map(opt => {
            const active = opt === 'Custom' ? isCustomActive : selected === opt;
            return (
              <button
                key={opt}
                onClick={() => opt === 'Custom' ? handleCustomClick() : handleSelect(opt)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  active
                    ? 'bg-card text-foreground shadow-sm border border-border/50'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Applied custom range label — always visible when custom is set */}
      {isCustomActive && appliedFrom && appliedTo && !showPicker && (
        <span className="text-xs text-muted-foreground font-mono">
          {fmtDate(appliedFrom)} → {fmtDate(appliedTo)}
        </span>
      )}

      {/* Date picker */}
      {showPicker && (
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-2 shadow-md">
          <input
            type="date"
            value={customFrom}
            onChange={e => setCustomFrom(e.target.value)}
            className="text-xs border border-border rounded-md px-2 py-1.5 bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring/30"
          />
          <span className="text-xs text-muted-foreground">to</span>
          <input
            type="date"
            value={customTo}
            onChange={e => setCustomTo(e.target.value)}
            className="text-xs border border-border rounded-md px-2 py-1.5 bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring/30"
          />
          <button
            onClick={handleCustomApply}
            disabled={!customFrom || !customTo}
            className="text-xs font-semibold px-3 py-1.5 bg-foreground text-background rounded-md disabled:opacity-40 hover:opacity-90 transition-opacity"
          >
            Apply
          </button>
          <button
            onClick={() => setShowPicker(false)}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
