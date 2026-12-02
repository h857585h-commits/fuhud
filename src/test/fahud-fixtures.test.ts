import { describe, expect, it } from 'vitest';
import { fahudCalendar, fahudLeagueTeams, missingCalendarFixtures, roundByes } from '@/lib/fahud-fixtures';

describe('official Fahud calendar', () => {
  it('has 14 professional teams and 91 fixtures over 13 rounds', () => {
    const matches = fahudCalendar.filter(m => m.tournamentId === 3);
    expect(fahudLeagueTeams.professional).toHaveLength(14);
    expect(matches).toHaveLength(91);
    expect(new Set(matches.map(m => m.round)).size).toBe(13);
    for (let i = 1; i <= 13; i++) expect(matches.filter(m => m.round === `الجولة ${i}`)).toHaveLength(7);
  });
  it('has 13 first-division teams, 78 fixtures and one different bye each round', () => {
    const matches = fahudCalendar.filter(m => m.tournamentId === 4);
    expect(fahudLeagueTeams.firstDivision).toHaveLength(13);
    expect(matches).toHaveLength(78);
    const byes = Array.from({ length: 13 }, (_, i) => roundByes(fahudLeagueTeams.firstDivision, matches.filter(m => m.round === `الجولة ${i + 1}`)));
    for (const bye of byes) expect(bye).toHaveLength(1);
    expect(new Set(byes.flat()).size).toBe(13);
    expect(byes[0]).toEqual([60]);
    expect(byes[12]).toEqual([58]);
  });
  it('does not duplicate any matchup within either league', () => {
    const keys = fahudCalendar.map(m => `${m.tournamentId}:${[m.homeId, m.awayId].sort((a,b) => a-b).join('-')}`);
    expect(new Set(keys).size).toBe(169);
  });
  it('preserves existing fixtures even with reversed team order', () => {
    expect(missingCalendarFixtures([{ tournamentId: 3, homeId: 41, awayId: 40 }])).toHaveLength(168);
    expect(missingCalendarFixtures(fahudCalendar)).toEqual([]);
  });
});