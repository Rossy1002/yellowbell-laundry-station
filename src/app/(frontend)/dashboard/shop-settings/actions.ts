'use server'

import config from '@payload-config'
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
    return { success: 'Shop settings saved successfully.' }
  } catch {
    return { error: 'We could not save your settings. Please try again.' }
  }
}
