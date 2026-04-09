import { useState } from 'react';
import { Send, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PickInputBox() {
  const [value, setValue] = useState('');
  const [lastPick, setLastPick] = useState(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!value.trim()) return;
    setLastPick({ text: value.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
    setValue('');
    setJustSubmitted(true);
    setTimeout(() => setJustSubmitted(false), 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <h3 className="text-sm font-semibold text-foreground">Quick Pick Entry</h3>
      </div>
      <div className="flex gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Lakers -4.5 2u"
          className="flex-1 bg-secondary/50 border border-border rounded-lg px-4 py-3 text-base font-mono text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground/20 transition-all"
        />
        <Button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="px-5 h-auto rounded-lg font-semibold gap-2"
        >
          {justSubmitted ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
          {justSubmitted ? 'Logged' : 'Log Pick'}
        </Button>
      </div>
      {lastPick && (
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Last logged:</span>
          <span className="font-mono font-medium text-foreground">{lastPick.text}</span>
          <span className="text-xs">at {lastPick.time}</span>
        </div>
      )}
    </div>
  );
}