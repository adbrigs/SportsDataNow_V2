import { useState } from 'react';
import { SPORTS, BET_TYPES, NEEDS_REVIEW } from '@/lib/dummyData';
import { usePicks, calcPnl } from '@/lib/PicksContext';
import { Filter, MoreVertical, Pencil, Trash2, Check, X, AlertTriangle } from 'lucide-react';

const resultStyles = {
  Win: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Loss: 'bg-red-50 text-red-700 border-red-200',
  Push: 'bg-amber-50 text-amber-700 border-amber-200',
  Pending: 'bg-blue-50 text-blue-700 border-blue-200',
};

const FilterTabs = ({ options, selected, onChange }) => (
  <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
    {options.map(opt => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
          selected === opt ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);

const RESULTS = ['Win', 'Loss', 'Push', 'Pending'];

function EditRow({ pick, onSave, onCancel }) {
  const [form, setForm] = useState({ ...pick });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const previewPnl = calcPnl(form.result, form.units, form.odds);

  return (
    <tr className="border-b border-border bg-amber-50/40">
      <td className="px-3 py-2"><input type="date" value={form.date} onChange={e => set('date', e.target.value)} className="w-full text-xs border border-border rounded px-2 py-1 bg-background" /></td>
      <td className="px-3 py-2">
        <select value={form.sport} onChange={e => set('sport', e.target.value)} className="text-xs border border-border rounded px-2 py-1 bg-background w-full">
          {SPORTS.filter(s => s !== 'All').map(s => <option key={s}>{s}</option>)}
        </select>
      </td>
      <td className="px-3 py-2"><input type="text" value={form.pick} onChange={e => set('pick', e.target.value)} className="w-full text-xs border border-border rounded px-2 py-1 bg-background font-mono" /></td>
      <td className="px-3 py-2">
        <select value={form.betType} onChange={e => set('betType', e.target.value)} className="text-xs border border-border rounded px-2 py-1 bg-background w-full">
          {BET_TYPES.filter(b => b !== 'All').map(b => <option key={b}>{b}</option>)}
        </select>
      </td>
      <td className="px-3 py-2"><input type="number" value={form.odds} onChange={e => set('odds', Number(e.target.value))} className="w-20 text-xs border border-border rounded px-2 py-1 bg-background font-mono" /></td>
      <td className="px-3 py-2"><input type="number" step="0.5" value={form.units} onChange={e => set('units', Number(e.target.value))} className="w-16 text-xs border border-border rounded px-2 py-1 bg-background font-mono" /></td>
      <td className="px-3 py-2">
        <select value={form.result} onChange={e => set('result', e.target.value)} className="text-xs border border-border rounded px-2 py-1 bg-background w-full">
          {RESULTS.map(r => <option key={r}>{r}</option>)}
        </select>
      </td>
      <td className={`px-3 py-2 font-mono text-xs font-semibold ${previewPnl > 0 ? 'text-emerald-600' : previewPnl < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
        {previewPnl > 0 ? '+' : ''}{previewPnl.toFixed(2)}u
      </td>
      <td className="px-3 py-2">
        <div className="flex gap-1">
          <button onClick={() => onSave(form)} className="p-1 rounded hover:bg-emerald-100 text-emerald-600"><Check className="w-3.5 h-3.5" /></button>
          <button onClick={onCancel} className="p-1 rounded hover:bg-red-50 text-red-500"><X className="w-3.5 h-3.5" /></button>
        </div>
      </td>
    </tr>
  );
}

export default function PicksTable({ picks }) {
  const { updatePick, deletePick } = usePicks();
  const [sport, setSport] = useState('All');
  const [betType, setBetType] = useState('All');
  const [reviewOnly, setReviewOnly] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const reviewIds = new Set(NEEDS_REVIEW.map(r => r.id));

  const filtered = picks.filter(p => {
    if (sport !== 'All' && p.sport !== sport) return false;
    if (betType !== 'All' && p.betType !== betType) return false;
    if (reviewOnly && !reviewIds.has(p.id)) return false;
    return true;
  });

  const handleSave = (updated) => {
    updatePick(updated);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    deletePick(id);
    setOpenMenu(null);
  };

  const reviewCount = picks.filter(p => reviewIds.has(p.id)).length;

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm">
      <div className="p-5 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <h3 className="text-sm font-semibold text-foreground">Pick Log</h3>
            <span className="text-xs text-muted-foreground font-mono">({filtered.length})</span>
            {reviewCount > 0 && (
              <button
                onClick={() => setReviewOnly(v => !v)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                  reviewOnly
                    ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                    : 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100'
                }`}
              >
                <AlertTriangle className="w-3 h-3" />
                {reviewCount} needs review
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <FilterTabs options={SPORTS} selected={sport} onChange={setSport} />
            <FilterTabs options={BET_TYPES} selected={betType} onChange={setBetType} />
          </div>
        </div>
      </div>
      {/* Mobile card view */}
      <div className="block sm:hidden divide-y divide-border/50" onClick={() => setOpenMenu(null)}>
        {filtered.map(p => {
          const needsReview = reviewIds.has(p.id);
          return (
            <div key={p.id} className={`px-4 py-3 ${needsReview && reviewOnly ? 'bg-amber-50/40' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-bold text-foreground">{p.pick}</span>
                    {needsReview && <AlertTriangle className="w-3 h-3 text-amber-500 shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs text-muted-foreground font-mono">{p.date}</span>
                    <span className="text-xs font-semibold">{p.sport}</span>
                    <span className="text-xs text-muted-foreground">{p.betType}</span>
                    <span className="text-xs font-mono text-muted-foreground">{p.odds > 0 ? `+${p.odds}` : p.odds}</span>
                    <span className="text-xs font-mono">{p.units}u</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold border ${resultStyles[p.result]}`}>{p.result}</span>
                    <p className={`text-xs font-mono font-bold mt-1 ${p.pnl > 0 ? 'text-emerald-600' : p.pnl < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                      {p.pnl > 0 ? '+' : ''}{p.pnl.toFixed(2)}u
                    </p>
                  </div>
                  <div className="relative">
                    <button onClick={e => { e.stopPropagation(); setOpenMenu(openMenu === p.id ? null : p.id); }} className="p-1 rounded hover:bg-secondary text-muted-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {openMenu === p.id && (
                      <div onClick={e => e.stopPropagation()} className="absolute right-6 top-0 z-20 bg-card border border-border rounded-lg shadow-lg py-1 w-36">
                        <button onClick={() => { setEditingId(p.id); setOpenMenu(null); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-secondary">
                          <Pencil className="w-3.5 h-3.5" /> Edit Pick
                        </button>
                        <button onClick={() => handleDelete(p.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50">
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-muted-foreground text-sm">No picks match the current filters.</div>
        )}
      </div>

      {/* Desktop table view */}
      <div className="hidden sm:block overflow-x-auto" onClick={() => setOpenMenu(null)}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {['Date', 'Sport', 'Pick', 'Type', 'Odds', 'Units', 'Result', 'P&L', ''].map((h, i) => (
                <th key={i} className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const needsReview = reviewIds.has(p.id);
              if (editingId === p.id) {
                return <EditRow key={p.id} pick={p} onSave={handleSave} onCancel={() => setEditingId(null)} />;
              }
              return (
                <tr
                  key={p.id}
                  className={`border-b border-border/50 transition-colors hover:bg-secondary/30 ${needsReview && reviewOnly ? 'bg-amber-50/40' : ''}`}
                >
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{p.date}</td>
                  <td className="px-5 py-3 text-xs font-semibold tracking-wide">{p.sport}</td>
                  <td className="px-5 py-3 font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      {p.pick}
                      {needsReview && (
                        <span title={NEEDS_REVIEW.find(r => r.id === p.id)?.reason}>
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{p.betType}</td>
                  <td className="px-5 py-3 font-mono text-xs">{p.odds > 0 ? `+${p.odds}` : p.odds}</td>
                  <td className="px-5 py-3 font-mono font-medium">{p.units}u</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${resultStyles[p.result]}`}>
                      {p.result}
                    </span>
                  </td>
                  <td className={`px-5 py-3 font-mono font-semibold ${p.pnl > 0 ? 'text-emerald-600' : p.pnl < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                    {p.pnl > 0 ? '+' : ''}{p.pnl.toFixed(2)}u
                  </td>
                  <td className="px-5 py-3 relative">
                    <button
                      onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === p.id ? null : p.id); }}
                      className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {openMenu === p.id && (
                      <div
                        onClick={e => e.stopPropagation()}
                        className="absolute right-8 top-2 z-20 bg-card border border-border rounded-lg shadow-lg py-1 w-36"
                      >
                        <button
                          onClick={() => { setEditingId(p.id); setOpenMenu(null); }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-secondary transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" /> Edit Pick
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-12 text-center text-muted-foreground text-sm">
                  No picks match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
