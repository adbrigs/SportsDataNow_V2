import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Send, Check, ArrowLeft, ClipboardList, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePicks } from '@/lib/PicksContext';

// Infer bet type from the pick description text
function inferBetType(pickStr) {
  if (/\bML\b/i.test(pickStr)) return 'ML';
  if (/[OU]\d/i.test(pickStr)) return 'Total';
  if (/\bplayer\s*prop\b/i.test(pickStr)) return 'Player Prop';
  if (/\bteam\s*prop\b/i.test(pickStr)) return 'Team Prop';
  return 'Spread';
}

// Parse a single pick line: "Lakers -4.5 2u @ -110"
// Returns null if the line can't be parsed
function parseLine(line) {
  const match = line.trim().match(/^(.+?)\s+([\d.]+)u\s*@\s*([+-]?\d+)\s*$/i);
  if (!match) return null;
  const [, pick, unitsStr, oddsStr] = match;
  const units = parseFloat(unitsStr);
  const odds = parseInt(oddsStr, 10);
  if (isNaN(units) || isNaN(odds)) return null;
  return {
    date: new Date().toISOString().slice(0, 10),
    sport: 'Other',
    pick: pick.trim(),
    betType: inferBetType(pick),
    odds,
    units,
    result: 'Pending',
    pnl: 0,
  };
}

export default function LogPicks() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [parseError, setParseError] = useState('');
  const { addPicks } = usePicks();
  const navigate = useNavigate();

  const lines = value.trim().split('\n').filter(l => l.trim());
  const parsed = lines.map(parseLine);
  const validCount = parsed.filter(Boolean).length;
  const invalidLines = lines.filter((_, i) => !parsed[i]);

  const handleSubmit = () => {
    if (!value.trim()) return;

    const newPicks = parsed.filter(Boolean);
    if (newPicks.length === 0) {
      setParseError('No valid picks found. Use format: Team Line Xu @ Odds (e.g. Lakers -4.5 2u @ -110)');
      return;
    }

    setParseError('');
    addPicks(newPicks);
    setSubmitted(true);
    setTimeout(() => navigate('/'), 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-background" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">Log Picks</h1>
              <p className="text-xs text-muted-foreground">Paste or type your picks below</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border shadow-md p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-semibold text-foreground">Pick Entry</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Enter one pick per line. Format: <span className="font-mono bg-secondary px-1 rounded">Team Line Units @ Odds</span>
          </p>
          <textarea
            value={value}
            onChange={(e) => { setValue(e.target.value); setParseError(''); }}
            placeholder={`Lakers -4.5 2u @ -110\nCeltics ML 1.5u @ -145\nYankees/Red Sox O8.5 1u @ -105`}
            rows={12}
            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground/20 transition-all resize-none"
          />

          {parseError && (
            <div className="flex items-start gap-2 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <p className="text-xs text-red-700">{parseError}</p>
            </div>
          )}

          {invalidLines.length > 0 && !parseError && (
            <div className="flex items-start gap-2 mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                {invalidLines.length} line(s) couldn't be parsed and will be skipped:{' '}
                <span className="font-mono">{invalidLines.join(', ')}</span>
              </p>
            </div>
          )}

          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-muted-foreground">
              {validCount > 0 ? `${validCount} pick(s) ready to log` : lines.length > 0 ? 'No valid picks yet' : 'No picks entered'}
            </span>
            <Button
              onClick={handleSubmit}
              disabled={validCount === 0 || submitted}
              className="gap-2 font-semibold"
            >
              {submitted ? (
                <><Check className="w-4 h-4" /> Logged!</>
              ) : (
                <><Send className="w-4 h-4" /> Log Picks</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
