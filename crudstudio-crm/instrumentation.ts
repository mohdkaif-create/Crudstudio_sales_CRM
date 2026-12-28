// Runs once when the Next.js server starts. It first applies any new database migrations. On a normal Node server (VPS, Docker, Render, Railway)
// this checks every minute for follow-ups that are due and sends the WhatsApp reminders.
// On serverless hosting (e.g. Vercel) call /api/cron/reminders every few minutes instead.
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  // database migrations run by themselves on every start, so a new deploy never misses one
  try { const { migrate } = await import('./lib/migrate'); await migrate(); } catch (e) { console.error('[migrate]', (e as Error).message); }
  if (process.env.REMINDERS === 'off') return;
  const { runReminders } = await import('./lib/reminders');
  const g = globalThis as unknown as { __crmReminders?: NodeJS.Timeout };
  if (g.__crmReminders) return;
  const tick = () => runReminders().catch(e => console.error('[reminders]', (e as Error).message));
  g.__crmReminders = setInterval(tick, 60_000);
  setTimeout(tick, 10_000);
}
