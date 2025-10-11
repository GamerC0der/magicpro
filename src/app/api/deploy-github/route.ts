import { NextRequest, NextResponse } from 'next/server';

const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;

const GITHUB_OAUTH_AUTHORIZE = 'https://github.com/login/oauth/authorize';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const redirectUri = searchParams.get('redirect_uri') || `${request.nextUrl.origin}/api/deploy-github/callback`;

  if (!GITHUB_CLIENT_ID) {
    return NextResponse.json({
      error: 'GitHub OAuth not configured',
      message: 'GITHUB_CLIENT_ID environment variable is required'
    }, { status: 500 });
  }

  const state = crypto.randomUUID();

  const authUrl = new URL(GITHUB_OAUTH_AUTHORIZE);
  authUrl.searchParams.set('client_id', GITHUB_CLIENT_ID);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('scope', 'read:user');
  authUrl.searchParams.set('state', state);

  return NextResponse.redirect(authUrl);
}