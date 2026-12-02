// Official uploaded 2026–2027 calendar, indexed by each league's listed team order.
const professionalTeams = [40, 41, 52, 45, 43, 53, 42, 50, 48, 49, 47, 54, 51, 46];
const firstDivisionTeams = [66, 62, 59, 64, 44, 63, 56, 61, 55, 57, 65, 58, 60];
const professionalRounds = [
  '1-2 3-4 5-6 7-8 9-10 11-12 13-14',
  '1-4 2-6 3-8 5-10 7-12 9-14 11-13',
  '1-6 4-8 2-10 3-12 5-14 7-13 9-11',
  '1-8 6-10 4-12 2-14 3-13 5-11 9-7',
  '1-10 8-12 6-14 4-13 2-11 5-7 3-9',
  '1-12 10-14 8-13 6-11 4-9 2-7 3-5',
  '1-14 12-13 10-11 8-9 6-7 4-5 2-3',
  '1-13 11-14 12-9 10-7 8-5 6-3 4-2',
  '1-11 13-9 14-7 12-5 10-3 8-2 4-6',
  '1-9 11-7 13-5 14-3 12-2 4-10 8-6',
  '1-7 9-5 11-3 13-2 4-14 12-6 10-8',
  '1-5 7-3 9-2 4-11 13-6 14-8 12-10',
  '1-3 5-2 4-7 9-6 11-8 13-10 14-12',
];
const firstDivisionRounds = [
  '1-2 3-4 5-6 7-8 9-10 11-12',
  '1-4 2-6 3-8 5-10 7-12 11-13',
  '1-6 4-8 2-10 3-12 7-13 9-11',
  '1-8 6-10 4-12 3-13 5-11 7-9',
  '1-10 8-12 4-13 2-11 3-9 5-7',
  '1-12 8-13 6-11 4-9 2-7 3-5',
  '12-13 10-11 8-9 6-7 4-5 2-3',
  '1-13 12-9 10-7 8-5 6-3 4-2',
  '1-11 13-9 12-5 10-3 8-2 6-4',
  '1-9 11-7 13-5 12-2 10-4 8-6',
  '1-7 9-5 11-3 13-2 12-6 10-8',
  '1-5 7-3 9-2 11-4 13-6 12-10',
  '1-3 5-2 7-4 9-6 11-8 13-10',
];
export type CalendarFixture = { tournamentId: number; homeId: number; awayId: number; round: string; stage: string; date: string; time: string };
function fixtures(tournamentId: number, teams: number[], rounds: string[]): CalendarFixture[] {
  return rounds.flatMap((round, index) => round.split(' ').map(pair => {
    const [home, away] = pair.split('-').map(Number);
    const homeId = home === undefined ? undefined : teams[home - 1];
    const awayId = away === undefined ? undefined : teams[away - 1];
    if (homeId === undefined || awayId === undefined) throw new Error('مواجهة غير صالحة في الرزنامة');
    return { tournamentId, homeId, awayId, round: `الجولة ${index + 1}`, stage: 'league', date: '', time: '' };
  }));
}
export const fahudCalendar = [...fixtures(3, professionalTeams, professionalRounds), ...fixtures(4, firstDivisionTeams, firstDivisionRounds)];
export const fahudLeagueTeams = { professional: professionalTeams, firstDivision: firstDivisionTeams };
export function missingCalendarFixtures(existing: { tournamentId: number | null; homeId: number; awayId: number }[]) {
  return fahudCalendar.filter(f => !existing.some(m => m.tournamentId === f.tournamentId && ((m.homeId === f.homeId && m.awayId === f.awayId) || (m.homeId === f.awayId && m.awayId === f.homeId))));
}
export function roundByes(teamIds: number[], matches: { homeId: number; awayId: number }[]) {
  if (teamIds.length % 2 === 0 || matches.length !== Math.floor(teamIds.length / 2)) return [];
  const played = new Set(matches.flatMap(m => [m.homeId, m.awayId]));
  return teamIds.filter(id => !played.has(id));
}