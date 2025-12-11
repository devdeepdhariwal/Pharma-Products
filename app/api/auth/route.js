import { NextResponse } from 'next/server';
import { setAuthCookie, clearAuthCookie } from '@/lib/auth';

export async function POST(request) {
  const { password, action } = await request.json();

  if (action === 'logout') {
    await clearAuthCookie();
    return NextResponse.json({ success: true });
  }

  if (password === process.env.ADMIN_PASSWORD) {
    await setAuthCookie();
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ success: false, error: 'Invalid password' }, { status: 401 });
}
