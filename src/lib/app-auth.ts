import 'server-only'

import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'

const appUserCollection = 'users' as const
export const appSessionCookie = 'app-session'
export const appSessionMaxAge = 60 * 60 * 24 * 7

function readAuthenticationReference(token: string) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')) as {
      collection?: unknown
      exp?: unknown
      id?: unknown
      sid?: unknown
    }
    if (
      claims.collection !== appUserCollection ||
      (typeof claims.id !== 'string' && typeof claims.id !== 'number') ||
      typeof claims.sid !== 'string' ||
      typeof claims.exp !== 'number' ||
      claims.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null
    }
    return { id: claims.id, sid: claims.sid }
  } catch {
    return null
  }
}

export async function getCurrentUser() {
  const token = (await cookies()).get(appSessionCookie)?.value
  if (!token) return null

  const payload = await getPayload({ config })
  const authHeaders = new Headers({ Authorization: `JWT ${token}` })
  const { user } = await payload.auth({ headers: authHeaders })

  if (user?.collection === appUserCollection) return user

  // Payload 4 beta can issue a valid local-login session while its JWT keyring
  // rejects the token. Keep Payload's stored session as the source of truth.
  const reference = readAuthenticationReference(token)
  if (!reference) return null
  const { docs } = await payload.find({
    collection: appUserCollection,
    overrideAccess: true,
    limit: 1,
    where: {
      and: [
        { id: { equals: reference.id } },
        { 'sessions.id': { equals: reference.sid } },
      ],
    },
  })
  const sessionUser = docs[0]
  const session = sessionUser?.sessions?.find((item) => item.id === reference.sid)
  if (!session || new Date(session.expiresAt).getTime() <= Date.now()) return null

  return { ...sessionUser, collection: appUserCollection }
}

export async function authenticateAppUser(email: string, password: string) {
  const payload = await getPayload({ config })
  const result = await payload.login({
    collection: appUserCollection,
    data: { email, password },
  })

  if (!result.token) throw new Error('Unable to create a secure session.')
  return result
}

export async function logoutAppUser() {
  const cookieStore = await cookies()
  cookieStore.delete(appSessionCookie)
}
