import { NextResponse } from 'next/server';

const COOKIE_NAME = 'mb_private_access';

export async function POST(request) {
  const data = await request.json();
  const code = String(data?.code || '');
  const expected = process.env.PRIVATE_ACCESS_CODE || 'preview';

  if (code !== expected) {
    return NextResponse.json(
      { ok: false, message: 'Código incorrecto.' },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, 'granted', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(0),
  });

  return response;
}

export { COOKIE_NAME };
