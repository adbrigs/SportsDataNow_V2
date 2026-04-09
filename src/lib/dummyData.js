export const PICKS_DATA = [
    { id: 1, date: '2026-04-05', sport: 'NBA', pick: 'Lakers -4.5', betType: 'Spread', odds: -110, units: 2, result: 'Pending', pnl: 0 },
    { id: 2, date: '2026-04-05', sport: 'NBA', pick: 'Celtics ML', betType: 'ML', odds: -145, units: 1.5, result: 'Pending', pnl: 0 },
    { id: 3, date: '2026-04-04', sport: 'MLB', pick: 'Yankees/Red Sox O8.5', betType: 'Total', odds: -105, units: 1, result: 'Win', pnl: 0.95 },
    { id: 4, date: '2026-04-04', sport: 'NBA', pick: 'Warriors +3', betType: 'Spread', odds: -110, units: 2, result: 'Loss', pnl: -2 },
    { id: 5, date: '2026-04-04', sport: 'NHL', pick: 'Bruins ML', betType: 'ML', odds: +130, units: 1, result: 'Win', pnl: 1.3 },
    { id: 6, date: '2026-04-03', sport: 'NBA', pick: 'Nuggets -6.5', betType: 'Spread', odds: -110, units: 3, result: 'Win', pnl: 2.73 },
    { id: 7, date: '2026-04-03', sport: 'NCAAB', pick: 'Duke ML', betType: 'ML', odds: -200, units: 2, result: 'Win', pnl: 1 },
    { id: 8, date: '2026-04-03', sport: 'NFL', pick: 'Chiefs -3', betType: 'Spread', odds: -110, units: 2, result: 'Loss', pnl: -2 },
    { id: 9, date: '2026-04-02', sport: 'MLB', pick: 'Dodgers ML', betType: 'ML', odds: -160, units: 1.5, result: 'Win', pnl: 0.94 },
    { id: 10, date: '2026-04-02', sport: 'NBA', pick: 'Bucks/Heat U224.5', betType: 'Total', odds: -110, units: 1, result: 'Push', pnl: 0 },
    { id: 11, date: '2026-04-01', sport: 'NHL', pick: 'Rangers +1.5', betType: 'Spread', odds: -155, units: 2, result: 'Win', pnl: 1.29 },
    { id: 12, date: '2026-04-01', sport: 'NBA', pick: 'Suns ML', betType: 'ML', odds: +120, units: 1, result: 'Loss', pnl: -1 },
    { id: 13, date: '2026-03-31', sport: 'NCAAB', pick: 'UConn -8', betType: 'Spread', odds: -110, units: 2, result: 'Win', pnl: 1.82 },
    { id: 14, date: '2026-03-31', sport: 'MLB', pick: 'Astros/Angels O9', betType: 'Total', odds: -115, units: 1, result: 'Loss', pnl: -1 },
    { id: 15, date: '2026-03-30', sport: 'NBA', pick: 'Knicks -2', betType: 'Spread', odds: -110, units: 2.5, result: 'Win', pnl: 2.27 },
    { id: 16, date: '2026-03-30', sport: 'NFL', pick: 'Eagles ML', betType: 'ML', odds: -130, units: 2, result: 'Win', pnl: 1.54 },
    { id: 17, date: '2026-03-29', sport: 'NHL', pick: 'Penguins ML', betType: 'ML', odds: +140, units: 1, result: 'Win', pnl: 1.4 },
    { id: 18, date: '2026-03-29', sport: 'NBA', pick: 'Mavs/Grizzlies O228', betType: 'Total', odds: -110, units: 1.5, result: 'Loss', pnl: -1.5 },
  ];
  
  export const PNL_DAILY = [
    { date: 'Mar 29', pnl: -0.1 },
    { date: 'Mar 30', pnl: 3.81 },
    { date: 'Mar 31', pnl: 0.82 },
    { date: 'Apr 1', pnl: 0.29 },
    { date: 'Apr 2', pnl: 0.94 },
    { date: 'Apr 3', pnl: 1.73 },
    { date: 'Apr 4', pnl: 0.25 },
  ];
  
  export const PNL_MONTHLY = [
    { date: 'Jan', pnl: 6.4 },
    { date: 'Feb', pnl: -2.1 },
    { date: 'Mar', pnl: 8.9 },
    { date: 'Apr', pnl: 2.1 },
  ];
  
  export const NEEDS_REVIEW = [
    { id: 4, pick: 'Warriors +3', reason: 'Line moved to +3.5 before tip — verify graded line' },
    { id: 8, pick: 'Chiefs -3', reason: 'Game postponed — confirm result source' },
    { id: 14, pick: 'Astros/Angels O9', reason: 'Extra innings — verify total rules' },
  ];
  
  export const SPORTS = ['All', 'NBA', 'MLB', 'NFL', 'NHL', 'NCAAB'];
  export const BET_TYPES = ['All', 'Spread', 'ML', 'Total', 'Player Prop', 'Team Prop'];
  
  export function getHeaderMetrics(picks) {
    const settled = picks.filter(p => p.result !== 'Pending');
    const wins = settled.filter(p => p.result === 'Win').length;
    const losses = settled.filter(p => p.result === 'Loss').length;
    const pushes = settled.filter(p => p.result === 'Push').length;
    const totalUnits = settled.reduce((acc, p) => acc + p.pnl, 0);
    const winRate = settled.length > 0 ? ((wins / (wins + losses)) * 100).toFixed(1) : '0.0';
    const totalRisked = settled.reduce((acc, p) => acc + p.units, 0);
    const roi = totalRisked > 0 ? ((totalUnits / totalRisked) * 100).toFixed(1) : '0.0';
  
    return {
      record: `${wins}-${losses}-${pushes}`,
      winRate: `${winRate}%`,
      units: totalUnits.toFixed(2),
      roi: `${roi}%`,
    };
  }
  
  export function getBreakdowns(picks) {
    const settled = picks.filter(p => p.result !== 'Pending');
    
    const bySport = {};
    const byType = {};
  
    settled.forEach(p => {
      if (!bySport[p.sport]) bySport[p.sport] = { wins: 0, total: 0 };
      if (!byType[p.betType]) byType[p.betType] = { wins: 0, total: 0 };
  
      if (p.result === 'Win') {
        bySport[p.sport].wins++;
        byType[p.betType].wins++;
      }
      if (p.result !== 'Push') {
        bySport[p.sport].total++;
        byType[p.betType].total++;
      }
    });
  
    const toArr = (obj) => Object.entries(obj).map(([name, d]) => ({
      name,
      wins: d.wins,
      total: d.total,
      rate: d.total > 0 ? ((d.wins / d.total) * 100).toFixed(1) : '0.0',
    }));
  
    return { bySport: toArr(bySport), byType: toArr(byType) };
  }