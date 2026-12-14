import { requireUser } from '@/lib/auth';
import { handle, json } from '@/lib/http';
import { loadState } from '@/lib/state';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const GET = handle(async () => json(await loadState(await requireUser())));
