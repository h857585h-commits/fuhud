import { createServerFn } from '@tanstack/react-start';

async function requireOwner() {
  const { getCurrentUser } = await import('@/lib/auth');
  const me = await getCurrentUser();
  if (!me || (me.role !== 'super' && !(me.permissions as Record<string, boolean> | null)?.canAccessAdmin)) throw new Error('هذه الميزة لمدير المنصة فقط');
}

export const getWeeklySummary = createServerFn({ method: 'POST' }).handler(async () => {
  await requireOwner();
  const { readWeeklySummary } = await import('@/lib/weekly-summary.server');
  return readWeeklySummary();
});

export const createWeeklySummary = createServerFn({ method: 'POST' }).handler(async () => {
  await requireOwner();
  const { generateWeeklySummary } = await import('@/lib/weekly-summary.server');
  try { return { summary: await generateWeeklySummary(), error: null as string | null }; }
  catch (e) { console.error('weekly summary failed', e); return { summary: null, error: e instanceof Error && e.message.startsWith('لا توجد') ? e.message : 'تعذر إعداد الملخص الآن، حاول بعد قليل' }; }
});
