/** Empty strings represent genuinely undetermined dates/times, not placeholder appointments. */
export function scheduleDate(value: unknown): string {
  const date = typeof value === 'string' ? value.trim() : '';
  if (!date || date === '—') return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('تاريخ غير صالح');
  const parsed = new Date(`${date}T12:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) throw new Error('تاريخ غير صالح');
  return date;
}

export function scheduleTime(value: unknown): string {
  const time = typeof value === 'string' ? value.trim() : '';
  if (!time || time === '—') return '';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error('وقت غير صالح');
  return time;
}

export function roundDate(startDate: string, days: number): string {
  const start = scheduleDate(startDate);
  if (!start) return '';
  const date = new Date(`${start}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}