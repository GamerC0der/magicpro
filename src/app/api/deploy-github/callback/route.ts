import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  if (!code) {
    return NextResponse.json({ error: 'No authorization code provided' }, { status: 400 });
  }

  const redirectUrl = new URL('/', request.nextUrl.origin);
  redirectUrl.searchParams.set('github_code', code);

  return NextResponse.redirect(redirectUrl);
}
