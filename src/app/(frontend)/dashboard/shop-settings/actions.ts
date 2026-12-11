'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'
import { appSessionCookie, appSessionMaxAge, getCurrentUser } from '@/lib/app-auth'

export type SettingsState = { error?: string; success?: string; timestamp?: number }

function readText(formData: FormData, key: string, max: number) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function updateShopSettings(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session has expired. Please sign in again.', timestamp: Date.now() }

  const shopName = readText(formData, 'shopName', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const phone = readText(formData, 'phone', 40)
  const address = readText(formData, 'address', 300)
  const openingTime = readText(formData, 'openingTime', 5)
  const closingTime = readText(formData, 'closingTime', 5)
  const currency = readText(formData, 'currency', 3)

  if (!shopName || !email.includes('@') || !phone) {
    return { error: 'Shop name, email, and phone are required.', timestamp: Date.now() }
  }
  if (!['PHP', 'USD'].includes(currency)) {
    return { error: 'Choose a supported currency.', timestamp: Date.now() }
  }

  try {
    const payload = await getPayload({ config })
    await payload.updateGlobal({
      slug: 'shop-settings',
      overrideAccess: false,
      user,
      data: { shopName, email, phone, address, openingTime, closingTime, currency: currency as 'PHP' | 'USD' },
    })
    revalidatePath('/dashboard/shop-settings')
    return { success: 'Shop settings saved successfully.', timestamp: Date.now() }
  } catch {
    return { error: 'We could not save your settings. Please try again.', timestamp: Date.now() }
  }
}

export async function createStaffAccount(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') {
    return { error: 'Only the Shop Owner can create user accounts.', timestamp: Date.now() }
  }

  const name = readText(formData, 'name', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const password = readText(formData, 'password', 100)
  const staffRole = readText(formData, 'role', 20) || 'cashier'

  if (!name || !email.includes('@')) {
    return { error: 'Full name and a valid email address are required.', timestamp: Date.now() }
  }
  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters long.', timestamp: Date.now() }
  }
  if (!['cashier', 'owner'].includes(staffRole)) {
    return { error: 'Invalid role selected.', timestamp: Date.now() }
  }

  try {
    const payload = await getPayload({ config })
    const existing = await payload.find({
      collection: 'users',
      overrideAccess: true,
      where: { email: { equals: email } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      return { error: 'An account with that email already exists.', timestamp: Date.now() }
    }

    await payload.create({
      collection: 'users',
      overrideAccess: true,
      data: {
        name,
        email,
        password,
        role: staffRole as 'cashier' | 'owner',
        isActive: true,
      },
    })

    revalidatePath('/dashboard/shop-settings')
    return { success: 'Account created successfully.', timestamp: Date.now() }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to create account.',
      timestamp: Date.now(),
    }
  }
}

export async function updateUserAccount(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') {
    return { error: 'Only the Shop Owner can edit user accounts.', timestamp: Date.now() }
  }

  const targetId = readText(formData, 'userId', 60)
  const name = readText(formData, 'name', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const password = readText(formData, 'password', 100)

  if (!targetId || !name || !email.includes('@')) {
    return { error: 'Full name and valid email address are required.', timestamp: Date.now() }
  }
  if (password && password.length < 8) {
    return { error: 'New password must be at least 8 characters long.', timestamp: Date.now() }
  }

  try {
    const payload = await getPayload({ config })
    const existing = await payload.find({
      collection: 'users',
      overrideAccess: true,
      where: {
        and: [
          { email: { equals: email } },
          { id: { not_equals: targetId } },
        ],
      },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      return { error: 'That email address is already used by another account.', timestamp: Date.now() }
    }

    const updateData: Record<string, unknown> = { name, email }
    if (password) updateData.password = password

    await payload.update({
      collection: 'users',
      id: targetId,
      overrideAccess: true,
      data: updateData,
    })

    if (String(targetId) === String(user.id) && password) {
      const loginRes = await payload.login({
        collection: 'users',
        data: { email, password },
      })
      if (loginRes.token) {
        ;(await cookies()).set(appSessionCookie, loginRes.token, {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: appSessionMaxAge,
        })
      }
    }

    revalidatePath('/dashboard', 'layout')
    revalidatePath('/dashboard/shop-settings')
    return {
      success: password
        ? 'Account profile and password updated successfully.'
        : 'Account profile details updated successfully.',
      timestamp: Date.now(),
    }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to update account.',
      timestamp: Date.now(),
    }
  }
}

export async function toggleStaffStatus(staffId: string | number, nextActive: boolean) {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') return

  const payload = await getPayload({ config })
  await payload.update({
    collection: 'users',
    id: staffId,
    overrideAccess: true,
    data: { isActive: nextActive },
  })
  revalidatePath('/dashboard/shop-settings')
}

export async function deleteStaffAccount(staffId: string | number) {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') return { error: 'Only the Shop Owner can delete accounts.' }

  try {
    const payload = await getPayload({ config })
    await payload.delete({
      collection: 'users',
      id: staffId,
      overrideAccess: true,
    })
    revalidatePath('/dashboard/shop-settings')
    return { success: 'Account removed.' }
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to remove account.' }
  }
}