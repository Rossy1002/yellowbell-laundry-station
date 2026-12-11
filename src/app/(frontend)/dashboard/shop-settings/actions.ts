'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'
import { getCurrentUser } from '@/lib/app-auth'

export type SettingsState = { error?: string; success?: string }

function readText(formData: FormData, key: string, max: number) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function updateShopSettings(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session has expired. Please sign in again.' }

  const shopName = readText(formData, 'shopName', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const phone = readText(formData, 'phone', 40)
  const address = readText(formData, 'address', 300)
  const openingTime = readText(formData, 'openingTime', 5)
  const closingTime = readText(formData, 'closingTime', 5)
  const currency = readText(formData, 'currency', 3)

  if (!shopName || !email.includes('@') || !phone) return { error: 'Shop name, email, and phone are required.' }
  if (!['PHP', 'USD'].includes(currency)) return { error: 'Choose a supported currency.' }

  try {
    const payload = await getPayload({ config })
    await payload.updateGlobal({
      slug: 'shop-settings',
      overrideAccess: false,
      user,
      data: { shopName, email, phone, address, openingTime, closingTime, currency: currency as 'PHP' | 'USD' },
    })
    revalidatePath('/dashboard/shop-settings')
    return { success: 'Shop settings saved successfully.' }
  } catch {
    return { error: 'We could not save your settings. Please try again.' }
  }
}

export async function createStaffAccount(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') {
    return { error: 'Only the Shop Owner can create staff accounts.' }
  }

  const name = readText(formData, 'name', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const password = readText(formData, 'password', 100)
  const staffRole = readText(formData, 'role', 20) || 'cashier'

  if (!name || !email.includes('@')) {
    return { error: 'Full name and a valid email address are required.' }
  }
  if (password.length < 8) {
    return { error: 'Password must be at least 8 characters long.' }
  }
  if (!['cashier', 'owner'].includes(staffRole)) {
    return { error: 'Invalid role selected.' }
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
      return { error: 'An account with that email already exists.' }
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
    return { success: `Account created for ${name} (${email}).` }
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to create staff account.' }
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
  if (!user || role !== 'owner') return { error: 'Only the Shop Owner can delete staff accounts.' }

  try {
    const payload = await getPayload({ config })
    await payload.delete({
      collection: 'users',
      id: staffId,
      overrideAccess: true,
    })
    revalidatePath('/dashboard/shop-settings')
    return { success: 'Staff account removed.' }
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to remove staff account.' }
  }
}

export async function updateOwnerAccount(_: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') {
    return { error: 'Only the Shop Owner can update owner credentials.' }
  }

  const name = readText(formData, 'name', 100)
  const email = readText(formData, 'email', 120).toLowerCase()
  const password = readText(formData, 'password', 100)

  if (!name || !email.includes('@')) {
    return { error: 'Owner name and valid email address are required.' }
  }
  if (password && password.length < 8) {
    return { error: 'New password must be at least 8 characters long.' }
  }

  try {
    const payload = await getPayload({ config })
    const existing = await payload.find({
      collection: 'users',
      overrideAccess: true,
      where: {
        and: [
          { email: { equals: email } },
          { id: { not_equals: user.id } },
        ],
      },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      return { error: 'That email address is already used by another account.' }
    }

    const updateData: Record<string, unknown> = { name, email }
    if (password) updateData.password = password

    await payload.update({
      collection: 'users',
      id: user.id,
      overrideAccess: true,
      data: updateData,
    })

    revalidatePath('/dashboard', 'layout')
    revalidatePath('/dashboard/shop-settings')
    return { success: 'Owner account updated successfully.' }
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unable to update owner account.' }
  }
}