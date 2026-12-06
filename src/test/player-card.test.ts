import { describe, expect, it } from 'vitest';
import { rpProgress, recentPlayerMatches } from '@/lib/player-card';
import type { Snapshot } from '@/lib/data';
describe('player card', () => {
  it('targets silver at 51 points and gold at 151 points', () => {
    expect(rpProgress(50).remaining).toBe(1);
    expect(rpProgress(51)).toMatchObject({ target: 151, remaining: 100, percent: 0 });
    expect(rpProgress(150).remaining).toBe(1);
    expect(rpProgress(151)).toMatchObject({ target: null, percent: 100 });
    expect(rpProgress(-8).percent).toBe(0);
  });
  it('shows only recorded participation in finished matches, including assists', () => {
    const data = {
      matches: [{ id: 1, date: '2026-12-01', time: '', status: 'finished' }, { id: 2, date: '2026-12-02', time: '', status: 'finished' }, { id: 3, date: '', time: '', status: 'scheduled' }, { id: 4, date: '2026-12-03', time: '', status: 'finished' }],
      events: [{ matchId: 2, playerId: 9, assistId: 7 }, { matchId: 3, playerId: 7 }],
      lineups: [{ matchId: 1, positions: [{ playerId: 7 }] }, { matchId: 3, positions: [{ playerId: 7 }] }],
    } as unknown as Snapshot;
    expect(recentPlayerMatches(data, 7).map(m => m.id)).toEqual([2, 1]);
    expect(recentPlayerMatches(data, 100)).toEqual([]);
  });
});
