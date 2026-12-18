import 'server-only';

/*
 * WhatsApp reminders through the official WhatsApp Business Cloud API (Meta).
 * Business-started messages must use a template that Meta has approved — see README, "WhatsApp reminders".
 * Nothing is sent until WHATSAPP_TOKEN and WHATSAPP_PHONE_NUMBER_ID are set.
 */
export const whatsappReady = () => !!(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);

export async function sendWhatsAppTemplate(to: string, params: string[]): Promise<{ ok: boolean; detail: string }> {
  if (!whatsappReady()) return { ok: false, detail: 'WhatsApp is not configured' };
  const base = process.env.WHATSAPP_API_BASE || 'https://graph.facebook.com';
  const ver = process.env.WHATSAPP_API_VERSION || 'v23.0';
  const body = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: to.replace(/\D/g, ''),
    type: 'template',
    template: {
      name: process.env.WHATSAPP_TEMPLATE || 'followup_reminder',
      language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
      components: [{ type: 'body', parameters: params.map(t => ({ type: 'text', text: (t || '-').replace(/\s+/g, ' ').slice(0, 300) })) }],
    },
  };
  try {
    const r = await fetch(`${base}/${ver}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    const j: any = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, detail: j?.error?.message || `HTTP ${r.status}` };
    return { ok: true, detail: j?.messages?.[0]?.id || 'sent' };
  } catch (e) {
    return { ok: false, detail: (e as Error).message };
  }
}
