import { z } from 'zod';

export const PUSH_CHOICES = { matches: 'الأهداف وأحداث المباريات', news: 'الأخبار الجديدة', reminders: 'تذكير بالمباريات', general: 'إشعارات الإدارة' } as const;
export type PushKind = keyof typeof PUSH_CHOICES;
export const preferencesSchema = z.object({ matches: z.boolean(), news: z.boolean(), reminders: z.boolean(), general: z.boolean() });
export function isPushEndpoint(value: string) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && (
      ['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com'].includes(u.hostname) ||
      u.hostname.endsWith('.notify.windows.com')
    );
  } catch { return false; }
}
export const endpointSchema = z.string().max(2048).refine(isPushEndpoint, 'عنوان جهاز الإشعارات غير صالح');
export const subscribeSchema = z.object({
  endpoint: endpointSchema,
  keys: z.object({ p256dh: z.string().regex(/^[A-Za-z0-9_-]{87}=?$/, 'مفتاح الجهاز غير صالح'), auth: z.string().regex(/^[A-Za-z0-9_-]{22}={0,2}$/, 'مفتاح الجهاز غير صالح') }),
  preferences: preferencesSchema,
});
export const broadcastSchema = z.object({ title: z.string().trim().min(1).max(90), body: z.string().trim().min(1).max(250), href: z.string().max(250).refine(v => /^\/(?!\/)[^\\\s]*$/.test(v), 'اختر رابطاً داخل المنصة') });
export function mayBroadcast(me: { role: string; banned?: boolean; permissions?: Record<string, boolean> | null } | null) {
  return !!me && !me.banned && (me.role === 'super' || me.permissions?.['canPublishAnnouncements'] === true);
}
export function reminderInstant(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
  // League appointments use the platform's Baghdad time (UTC+3).
  const at = Date.parse(`${date}T${time}:00+03:00`);
  return Number.isFinite(at) ? at : null;
}
export function isReminderDue(match: { status: string; date: string; time: string }, now: number) {
  const at = reminderInstant(match.date, match.time);
  return match.status === 'scheduled' && at !== null && at > now && at <= now + 60 * 60 * 1000;
}
