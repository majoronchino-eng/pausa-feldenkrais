import { NextResponse } from 'next/server';

function getEndpoint(type) {
  if (type === 'contact') {
    return process.env.FORMSPREE_CONTACT_ENDPOINT || '';
  }

  if (type === 'event') {
    return process.env.FORMSPREE_EVENT_ENDPOINT || '';
  }

  return '';
}

function buildFallback(type, payload) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5491144242206';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';

  const body = Object.entries(payload)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
  const subject =
    type === 'event' ? 'Inscripción a eventos vía formulario' : 'Formulario simple';
  const mailtoUrl = contactEmail
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : '';

  const preferredAction =
    type === 'contact' && mailtoUrl ? 'mailto' : whatsappUrl ? 'whatsapp' : 'mailto';

  return { whatsappUrl, mailtoUrl, preferredAction };
}

export async function POST(request) {
  const data = await request.json();
  const { type, payload } = data ?? {};

  if (!type || !payload || typeof payload !== 'object') {
    return NextResponse.json({ ok: false, message: 'Invalid payload.' }, { status: 400 });
  }

  const endpoint = getEndpoint(type);

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, message: 'Unable to submit form.' },
        { status: response.status },
      );
    }

    return NextResponse.json({ ok: true, mode: 'endpoint' });
  }

  return NextResponse.json({
    ok: true,
    mode: 'fallback',
    ...buildFallback(type, payload),
  });
}
