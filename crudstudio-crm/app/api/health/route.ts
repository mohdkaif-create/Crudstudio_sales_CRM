import { q } from '@/lib/db';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  try { const r = await q<{ n: number }>('SELECT COUNT(*)::int AS n FROM users'); return Response.json({ ok: true, db: 'ok', users: r[0].n }); }
  catch (e) { return Response.json({ ok: false, db: 'error', message: (e as Error).message.split('\n')[0] }, { status: 503 }); }
}
