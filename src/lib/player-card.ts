import type { Snapshot } from './data';

export function rpProgress(points: number) {
  const target = points > 150 ? null : points > 50 ? 151 : 51;
  const start = points > 50 ? 51 : 0;
  return { target, nextLabel: points > 50 ? 'ذهبي' : 'فضي', remaining: target === null ? 0 : target - points, percent: target === null ? 100 : Math.max(0, Math.min(100, (points - start) / (target - start) * 100)) };
}

// A team fixture alone is not evidence that a player participated.
export function recentPlayerMatches(data: Pick<Snapshot, 'matches' | 'events' | 'lineups'>, playerId: number) {
  const ids = new Set(data.events.filter(e => e.playerId === playerId || e.assistId === playerId).map(e => e.matchId));
  data.lineups.forEach(l => { if (l.positions.some(p => p.playerId === playerId)) ids.add(l.matchId); });
  return data.matches.filter(m => m.status === 'finished' && ids.has(m.id))
    .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time) || b.id - a.id).slice(0, 5);
}
