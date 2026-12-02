import { describe, expect, it } from 'vitest';
import { roundDate, scheduleDate, scheduleTime } from '@/lib/match-schedule';

describe('undetermined appointments', () => {
  it('allows an undetermined date without fabricating one', () => {
    expect(scheduleDate('')).toBe('');
    expect(scheduleDate('—')).toBe('');
  });
  it('allows an undetermined time independently of its date', () => {
    expect(scheduleDate('2026-12-03')).toBe('2026-12-03');
    expect(scheduleTime('')).toBe('');
    expect(scheduleTime('—')).toBe('');
  });
  it('accepts a later specified appointment', () => {
    expect(scheduleDate('2026-12-03')).toBe('2026-12-03');
    expect(scheduleTime('14:00')).toBe('14:00');
  });
  it('rejects impossible dates and times', () => {
    expect(() => scheduleDate('2026-02-30')).toThrow();
    expect(() => scheduleTime('25:00')).toThrow();
  });
  it('leaves generated rounds undated when no start is given', () => {
    expect(roundDate('', 4)).toBe('');
    expect(roundDate('2026-12-03', 4)).toBe('2026-12-07');
  });
});