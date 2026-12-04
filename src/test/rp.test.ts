import { describe, expect, it } from 'vitest';
import { playerRp, rpTier } from '@/lib/rp';
const match = (o: any) => ({ id: 1, homeId: 1, awayId: 2, status: 'finished', homeScore: 2, awayScore: 0, tournamentId: 1, motmPlayerId: null, ...o });
const player = (o: any) => ({ id: 1, teamId: 1, name: 'أ', position: 'MID', number: 9, ...o });
const run = (d: any) => playerRp({ lineups: [], ...d } as any);
describe('RP', () => {
  it('appearance + goal + win', () => { expect(run({ players: [player({})], matches: [match({})], events: [{ matchId: 1, playerId: 1, type: 'goal', teamId: 1 }] })[0].rp).toBe(5 + 10 + 5); });
  it('defender goal is 15 and gets clean sheet', () => { const r = run({ players: [player({ position: 'DEF' })], matches: [match({})], events: [{ matchId: 1, playerId: 1, type: 'goal', teamId: 1 }], lineups: [{ matchId: 1, teamId: 1, positions: [{ playerId: 1 }] }] }); expect(r[0].rp).toBe(5 + 15 + 10 + 5); });
  it('assist, motm, cards, own goal', () => { const r = run({ players: [player({ id: 1 }), player({ id: 2 })], matches: [match({ homeScore: 0, awayScore: 1, motmPlayerId: 1 })], events: [{ matchId: 1, playerId: 2, assistId: 1, type: 'goal', teamId: 1 }, { matchId: 1, playerId: 1, type: 'yellow', teamId: 1 }, { matchId: 1, playerId: 1, type: 'red', teamId: 1 }, { matchId: 1, playerId: 1, type: 'own-goal', teamId: 1 }] }); expect(r.find(p => p.id === 1)!.rp).toBe(5 + 7 + 15 - 3 - 8 - 5); });
  it('unfinished matches give nothing', () => { expect(run({ players: [player({})], matches: [match({ status: 'scheduled' })], events: [{ matchId: 1, playerId: 1, type: 'goal', teamId: 1 }] })[0].rp).toBe(0); });
  it('tiers', () => { expect(rpTier(50).id).toBe('bronze'); expect(rpTier(51).id).toBe('silver'); expect(rpTier(151).id).toBe('gold'); });
});
