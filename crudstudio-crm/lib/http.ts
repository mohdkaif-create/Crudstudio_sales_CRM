export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
export const fail = (message: string, status = 400) => json({ error: message }, status);
export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }
export async function readBody<T = Record<string, unknown>>(req: Request, max = 2_000_000): Promise<T> {
  const t = await req.text();
  if (t.length > max) throw new HttpError(413, 'Request too large');
  try { return (t ? JSON.parse(t) : {}) as T; } catch { throw new HttpError(400, 'Invalid request'); }
}
export function handle(fn: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    try { return await fn(req); }
    catch (e) {
      if (e instanceof HttpError) return fail(e.message, e.status);
      console.error(e);
      return fail('Something went wrong on the server. Please try again.', 500);
    }
  };
}
