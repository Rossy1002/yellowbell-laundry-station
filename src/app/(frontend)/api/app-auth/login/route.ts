import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import {
  appSessionCookie,
  appSessionMaxAge,
  authenticateAppUser,
} from '@/lib/app-auth'

function field(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function backToLogin(error: string) {
  return new Response(null, {
    status: 303,
    headers: { Location: `/login?error=${encodeURIComponent(error)}` },
  })
}

export async function POST(request: Request) {
  const formData = await request.formData()
  const mode = field(formData, 'mode')
  const name = field(formData, 'name')
  const email = field(formData, 'email').toLowerCase()
  const password = field(formData, 'password')

  if (!email || !password) return backToLogin('Enter both your email and password.')

  try {
    if (mode === 'signup') {
      if (name.length < 2) return backToLogin('Enter your name.')
      if (!email.includes('@')) return backToLogin('Enter a valid email address.')
      if (password.length < 8) return backToLogin('Password must be at least 8 characters.')

      const payload = await getPayload({ config })
      await payload.create({
        collection: 'users',
        overrideAccess: false,
        data: { name, email, password },
      })
    }

    const auth = await authenticateAppUser(email, password)
    const response = new NextResponse(null, {
      status: 303,
      headers: { Location: '/dashboard' },
    })
    response.cookies.set(appSessionCookie, auth.token!, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: appSessionMaxAge,
    })
    return response
  } catch {
    return backToLogin(
      mode === 'signup'
        ? 'An account with that email may already exist.'
        : 'Email or password is incorrect. Please try again.',
    )
  }

}
