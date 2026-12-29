// Receives a free-review request from the form and forwards it by email.
// It answers ok:true only after Resend has accepted the email, so the page
// never shows a success message for a request that did not go out.
//
// Environment variables on the Vercel project (never in the repo):
//   RESEND_API_KEY  key from resend.com
//   REVIEW_TO       address that receives the requests
//   REVIEW_FROM     optional sender; until the domain is verified in Resend,
//                   the default only delivers to the Resend account's own address
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
export const isEmail = (v) => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(v);
export const isPhone = (v) => /^[+\d][\d\s()/.-]*$/.test(v) && v.replace(/\D/g, '').length >= 6;

export async function POST(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (origin && host && URL.canParse(origin) && new URL(origin).host !== host) return json(403, { ok: false, error: 'origin' });

  let data;
  try {
    const raw = await request.text();
    if (raw.length > 5000) return json(413, { ok: false, error: 'size' });
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'json' });
  }
  if (!data || typeof data !== 'object') return json(400, { ok: false, error: 'json' });

  // Hidden field that people never see. A filled one is a robot.
  if (data.website) return json(400, { ok: false, error: 'spam' });

  const firm = clean(data.firm, 120);
  const place = clean(data.place, 80);
  const contact = clean(data.contact, 120);
  const lang = data.lang === 'en' ? 'en' : 'sr';
  // The box on the form is never ticked in advance. No tick, no email.
  if (data.consent !== 'yes') return json(422, { ok: false, error: 'consent' });
  if (!firm || !place || !(isEmail(contact) || isPhone(contact))) return json(422, { ok: false, error: 'fields' });

  const { RESEND_API_KEY: key, REVIEW_TO: to, REVIEW_FROM: from = 'Viktorious <onboarding@resend.dev>' } = process.env;
  if (!key || !to) {
    console.error('pregled: RESEND_API_KEY or REVIEW_TO is not set');
    return json(503, { ok: false, error: 'not-configured' });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Besplatan pregled: ${firm}, ${place}`,
        text: `Firma: ${firm}\nMesto: ${place}\nKontakt: ${contact}\nJezik strane: ${lang}\nSaglasnost za kontakt: označena, ${new Date().toISOString()}\n\nObećan odgovor: u roku od jednog radnog dana.`,
        ...(isEmail(contact) ? { reply_to: contact } : {}),
      }),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok || !body?.id) {
      console.error('pregled: Resend refused the email', res.status, body?.name);
      return json(502, { ok: false, error: 'send' });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error('pregled: Resend could not be reached', err?.name);
    return json(502, { ok: false, error: 'send' });
  }
}
