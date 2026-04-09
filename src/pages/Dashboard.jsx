import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HeaderMetrics from '../components/dashboard/HeaderMetrics';
import PicksTable from '../components/dashboard/PicksTable';
import BreakdownCards from '../components/dashboard/BreakdownCards';
import PnLChart from '../components/dashboard/PnLChart';
import DateRangeSelector from '../components/dashboard/DateRangeSelector';
import { getHeaderMetrics, getBreakdowns } from '../lib/dummyData';
import { usePicks } from '../lib/PicksContext';

function filterPicks(picks, dateRange) {
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  if (dateRange === '7d') {
    const cutoff = new Date(today);
    cutoff.setDate(cutoff.getDate() - 7);
    cutoff.setHours(0, 0, 0, 0);
    return picks.filter(p => new Date(p.date) >= cutoff);
  }
  if (dateRange === '30d') {
    const cutoff = new Date(today);
    cutoff.setDate(cutoff.getDate() - 30);
    cutoff.setHours(0, 0, 0, 0);
    return picks.filter(p => new Date(p.date) >= cutoff);
  }
  if (dateRange.includes('→')) {
    const [from, to] = dateRange.split('→').map(s => s.trim());
    const fromDate = new Date(from);
    fromDate.setHours(0, 0, 0, 0);
    const toDate = new Date(to);
    toDate.setHours(23, 59, 59, 999);
    return picks.filter(p => {
      const d = new Date(p.date);
      return d >= fromDate && d <= toDate;
    });
  }
  return picks;
}

export default function Dashboard() {
  const [dateRange, setDateRange] = useState('30d');
  const { picks } = usePicks();
  const filteredPicks = filterPicks(picks, dateRange);
  const metrics = getHeaderMetrics(filteredPicks);
  const breakdowns = getBreakdowns(filteredPicks);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center shadow-sm">
              <Activity className="w-5 h-5 text-background" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">Bet Tracker</h1>
              <p className="text-xs text-muted-foreground">Performance dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DateRangeSelector selected={dateRange} onChange={setDateRange} />
            <Link to="/log-picks">
              <Button variant="default" size="sm" className="gap-2 text-xs font-semibold shadow-sm">
                <ClipboardList className="w-3.5 h-3.5" />
                Log Picks
              </Button>
            </Link>
          </div>
        </div>

        {/* Metrics */}
        <div className="mb-6">
          <HeaderMetrics {...metrics} />
        </div>

        {/* Main grid: Chart + Breakdowns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5 lg:items-stretch">
          <div className="lg:col-span-2 flex flex-col">
            <PnLChart picks={filteredPicks} className="flex-1" />
          </div>
          <div className="lg:col-span-1">
            <BreakdownCards {...breakdowns} />
          </div>
        </div>
        <div className="mb-8">
          <PicksTable picks={filteredPicks} />
        </div>
      </div>
    </div>
  );
}
