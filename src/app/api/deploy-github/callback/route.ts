import { NextRequest, NextResponse } from 'next/server';

const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  if (!code) {
    return NextResponse.json({ error: 'No authorization code provided' }, { status: 400 });
  }

  // In a real implementation, you'd validate the state parameter for CSRF protection
  // For now, we'll store the code in a way the frontend can access it

  // Redirect back to the main page with the code as a query parameter
  const redirectUrl = new URL('/', request.nextUrl.origin);
  redirectUrl.searchParams.set('github_code', code);

  return NextResponse.redirect(redirectUrl);
}
