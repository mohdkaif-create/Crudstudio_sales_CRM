import 'server-only';
import type { Db } from './db';
export async function wipeAll(db: Db) {
  await db.query('TRUNCATE activities, meetings, quotes, invoices, expenses, projects, tasks, notifications, attendance, leaves, leads, office_expenses');
}
