import 'server-only';
import { allUsers, getSettings, User, hasPage } from './db';
import { select, toClient, maxNum, Coll } from './collections';
import { today } from './time';

export const publicUser = (u: User) => ({ id: u.id, n: u.name, role: u.role === 'OWNER' ? 'owner' : 'employee', title: u.title, c: u.color, email: u.email, t: u.target, pages: u.role === 'OWNER' ? null : u.pages, wa: u.phone, ...(u.active ? {} : { locked: true }) });

const PREFIXES: [string, Coll, string][] = [['L', 'leads', 'L-'], ['M', 'meets', 'M-'], ['Q', 'quotes', 'Q-'], ['P', 'projects', 'P-'], ['I', 'invoices', 'INV-'], ['A', 'acts', 'A'], ['T', 'tasks', 'T-'], ['N', 'notifs', 'N'], ['E', 'expenses', 'E'], ['V', 'leaves', 'V']];

/** Next free number for each id prefix, over all rows, so new ids never collide between people. */
async function seq() {
  const vals = await Promise.all(PREFIXES.map(([, c, p]) => maxNum(c, p)));
  const s: Record<string, number> = Object.fromEntries(PREFIXES.map(([k], i) => [k, vals[i]]));
  s.L = Math.max(s.L, 1000); s.M = Math.max(s.M, 100);
  return s;
}

/**
 * Everything the signed-in person is allowed to see.
 * Owners see the whole company. Employees see their own leads (plus the leads their projects, tasks and
 * meetings point to, for names), their meetings, tasks, attendance and leave, and the projects they run.
 * Employees never receive expenses, other people's attendance or other people's tasks.
 */
export async function loadState(me: User) {
  const owner = me.role === 'OWNER';
  const [users, set, sq] = await Promise.all([allUsers(), getSettings(), seq()]);
  let leads: any[], acts: any[], meets: any[], quotes: any[], projects: any[], invoices: any[], expenses: any[], tasks: any[], att: any[], leaves: any[];
  if (owner) {
    [leads, acts, meets, quotes, projects, invoices, expenses, tasks, att, leaves] = await Promise.all([
      select('leads'), select('acts', '', [], 'ORDER BY date DESC, id DESC'), select('meets'), select('quotes'), select('projects'),
      select('invoices'), select('expenses'), select('tasks'), select('att'), select('leaves')]);
  } else {
    // Everyone sees every lead (with its owner) and every meeting. Notes, quotations and money stay with the lead owner.
    const [allLeads, allMeets, myTasks] = await Promise.all([select('leads'), select('meets'), select('tasks', 'assignee_id = $1', [me.id])]);
    // the closing value of a won (100%) deal is for the owners only
    leads = allLeads.map(l => (l.stage === 'Won' ? { ...l, value: 0 } : l)); meets = allMeets;
    const own = allLeads.filter(l => l.ownerId === me.id).map(l => l.id);
    // money pages (granted in Administration) need every converted deal; otherwise only the person's own
    const money = hasPage(me, 'payments') || hasPage(me, 'finance');
    projects = money ? await select('projects') : await select('projects', "pm_id = $1 OR lead_id = ANY($2) OR devs ? $1", [me.id, own]);
    const work = [...new Set([...own, ...projects.map(p => p.leadId), ...myTasks.map(t => t.leadId)])].filter(Boolean);
    [acts, quotes, invoices, att, leaves] = await Promise.all([
      select('acts', 'lead_id = ANY($1)', [own], 'ORDER BY date DESC, id DESC'),
      select('quotes', 'lead_id = ANY($1)', [work]),
      select('invoices', 'project_id = ANY($1)', [projects.map(p => p.id)]),
      select('att', 'user_id = $1', [me.id]),
      select('leaves', 'user_id = $1', [me.id])]);
    expenses = hasPage(me, 'finance') ? await select('expenses') : [];
    tasks = myTasks;
  }
  const notifs = await select('notifs', 'to_id = $1', [me.id], 'ORDER BY at DESC LIMIT 300');
  // private notes: always only the signed-in person's own, for owners too
  const pnotes = await select('pnotes', 'user_id = $1', [me.id], 'ORDER BY updated_at DESC');
  // office expenses: everyone sees everyone's
  const oexp = await select('oexp', '', [], 'ORDER BY date DESC');
  const attObj: Record<string, unknown> = {};
  for (const a of att) { const { id, ...v } = toClient.att(a); attObj[id] = v; }

  return {
    me: { ...publicUser(me), mustChange: me.mustChangePassword },
    users: users.map(publicUser),
    state: {
      v: 2, demo: process.env.ALLOW_DEMO === 'true', since: set.since || today(), sample: set.sample === 'true', seq: sq,
      leads: leads.map(toClient.leads), acts: acts.map(toClient.acts), meets: meets.map(toClient.meets),
      quotes: quotes.map(toClient.quotes), projects: projects.map(toClient.projects), invoices: invoices.map(toClient.invoices),
      expenses: expenses.map(toClient.expenses), tasks: tasks.map(toClient.tasks), notifs: notifs.map(toClient.notifs),
      leaves: leaves.map(toClient.leaves), att: attObj, pnotes: pnotes.map(toClient.pnotes), oexp: oexp.map(toClient.oexp),
    },
  };
}
