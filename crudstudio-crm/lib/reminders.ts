import 'server-only';
import { q } from './db';
import { sendWhatsAppTemplate, whatsappReady } from './whatsapp';

const TZ = () => process.env.APP_TIMEZONE || 'Asia/Kolkata';
const nowParts = () => {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: TZ(), year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour === '24' ? '00' : p.hour}:${p.minute}` };
};
const t12 = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };

/**
 * Sends a WhatsApp message to the lead owner when a follow-up time arrives.
 * Each follow-up (date + time) is claimed once in the database, so it is never sent twice — even with several servers.
 * Follow-ups with a date but no time are sent at the start of office hours (REMINDER_DEFAULT_TIME, default 12:00).
 */
export async function runReminders() {
  if (!whatsappReady()) return { sent: 0, failed: 0, skipped: 'WhatsApp is not configured' };
  const { date, time } = nowParts();
  const def = process.env.REMINDER_DEFAULT_TIME || '12:00';
  // claim due follow-ups: today, time reached, not yet reminded for this date|time
  const due = await q<any>(
    `UPDATE leads l SET reminded = l.next || '|' || COALESCE(NULLIF(l.next_time, ''), $3)
       FROM users u
      WHERE u.id = l.owner_id AND u.active AND u.phone <> ''
        AND l.stage IN ('Lead','Meeting','Proposal','Negotiation')
        AND l.next = $1 AND COALESCE(NULLIF(l.next_time, ''), $3) <= $2
        AND l.reminded <> l.next || '|' || COALESCE(NULLIF(l.next_time, ''), $3)
    RETURNING l.id, l.company, l.contact, l.phone AS client_phone, l.next_time, l.next_note, l.stage, u.id AS user_id, u.name AS user_name, u.phone AS to_phone`,
    [date, time, def]);
  let sent = 0, failed = 0;
  for (const r of due) {
    const res = await sendWhatsAppTemplate(r.to_phone, [
      ((w: string[]) => (/^(mohd|md|mohammad|mohammed)\.?$/i.test(w[0]) && w[1] ? w[1] : w[0]))(String(r.user_name).split(' ')),
      r.company,
      [r.contact, r.client_phone].filter(Boolean).join(' · '),
      t12(r.next_time || def),
      r.next_note || 'Follow-up call',
    ]);
    res.ok ? sent++ : failed++;
    await q('INSERT INTO reminder_log(lead_id, user_id, to_phone, ok, detail) VALUES ($1,$2,$3,$4,$5)', [r.id, r.user_id, r.to_phone, res.ok, res.detail]);
    if (!res.ok) console.error(`[reminders] WhatsApp to ${r.user_name} failed: ${res.detail}`);
  }
  return { sent, failed };
}
