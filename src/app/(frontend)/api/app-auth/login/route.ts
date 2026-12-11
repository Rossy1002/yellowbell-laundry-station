import { NextResponse } from 'next/server'
import { appSessionCookie, appSessionMaxAge, authenticateAppUser } from '@/lib/app-auth'

export async function POST(request: Request) {
  const formData = await request.formData()
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')

  if (!email || !password) {
    return NextResponse.redirect(new URL('/login?error=Please+enter+your+email+and+password.', request.url), 303)
  }

  try {
    const result = await authenticateAppUser(email, password)
    const user = result.user as { role?: string; isActive?: boolean }

    if (user?.isActive === false) {
      return NextResponse.redirect(
        new URL('/login?error=Your+account+is+deactivated.+Contact+the+Shop+Owner.', request.url),
        303,
      )
    }

    const targetPath = user?.role === 'cashier' ? '/cashier' : '/dashboard'
    const response = NextResponse.redirect(new URL(targetPath, request.url), 303)

    response.cookies.set(appSessionCookie, result.token!, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: appSessionMaxAge,
      secure: process.env.NODE_ENV === 'production',
    })

    return response
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Invalid email or password.'
    const safeMsg =
      rawMsg.toLowerCase().includes('credential') || rawMsg.toLowerCase().includes('email')
        ? 'Invalid email or password.'
        : `Login error: ${rawMsg}`
    return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(safeMsg)}`, request.url), 303)
  }
}