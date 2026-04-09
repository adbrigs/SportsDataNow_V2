import React, { createContext, useContext, useState } from 'react';
import { PICKS_DATA } from './dummyData';

export function calcPnl(result, units, odds) {
  if (result === 'Win') {
    return odds > 0
      ? parseFloat((units * odds / 100).toFixed(2))
      : parseFloat((units * 100 / Math.abs(odds)).toFixed(2));
  }
  if (result === 'Loss') return parseFloat((-units).toFixed(2));
  return 0; // Push or Pending
}

const PicksContext = createContext();

export function PicksProvider({ children }) {
  const [picks, setPicks] = useState(PICKS_DATA);

  const updatePick = (updated) => {
    const pnl = calcPnl(updated.result, updated.units, updated.odds);
    setPicks(prev => prev.map(p => p.id === updated.id ? { ...updated, pnl } : p));
  };

  const deletePick = (id) => {
    setPicks(prev => prev.filter(p => p.id !== id));
  };

  const addPicks = (newPicks) => {
    const maxId = picks.reduce((max, p) => Math.max(max, p.id), 0);
    const withIds = newPicks.map((p, i) => ({ ...p, id: maxId + i + 1 }));
    setPicks(prev => [...withIds, ...prev]);
  };

  return (
    <PicksContext.Provider value={{ picks, updatePick, deletePick, addPicks }}>
      {children}
    </PicksContext.Provider>
  );
}

export function usePicks() {
  return useContext(PicksContext);
}
