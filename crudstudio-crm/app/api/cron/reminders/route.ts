import { runReminders } from '@/lib/reminders';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* For hosts without a long-running server: call every 1–5 minutes with ?key=CRON_SECRET (or header x-cron-key). */
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('key') || req.headers.get('x-cron-key') || (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!process.env.CRON_SECRET || key !== process.env.CRON_SECRET) return Response.json({ error: 'Not allowed' }, { status: 401 });
  return Response.json(await runReminders());
}
