import { createFileRoute } from '@tanstack/react-router';
import { authenticateCronRequest } from '@/integrations/supabase/cron-auth';
import { z } from 'zod';
export const Route = createFileRoute('/api/public/jobs/match-reminders')({
  server: { handlers: { POST: async ({ request }) => {
    const failure = await authenticateCronRequest(request); if (failure) return failure;
    if (!z.object({ kind: z.literal('hourly') }).safeParse(await request.json().catch(() => null)).success) return Response.json({ error: 'طلب غير صالح' }, { status: 400 });
    const { sendMatchReminders } = await import('@/lib/push.server');
    return Response.json(await sendMatchReminders());
  } } },
});
