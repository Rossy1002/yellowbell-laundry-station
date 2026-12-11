'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { getCurrentUser } from '@/lib/app-auth'

export async function createOwnerExpenseAction(formData: FormData) {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') redirect('/login')

  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'electricity')
  const amount = Number(formData.get('amount') || 0)
  const expenseDate = String(formData.get('expenseDate') || '').trim() || new Date().toISOString().split('T')[0]
  const notes = String(formData.get('notes') || '').trim()

  if (!title || amount <= 0) return

  const payload = await getPayload({ config })
  await payload.create({
    collection: 'expenses',
    overrideAccess: true,
    data: {
      title,
      category: category as never,
      amount,
      expenseDate,
      notes,
      recordedBy: user.name || user.email,
    },
  })

  revalidatePath('/dashboard/expenses')
  revalidatePath('/dashboard')
  revalidatePath('/dashboard/financial-report')
  revalidatePath('/cashier/expenses')
}

export async function deleteOwnerExpenseAction(formData: FormData) {
  const user = await getCurrentUser()
  const role = (user as { role?: string } | null)?.role
  if (!user || role !== 'owner') return

  const id = String(formData.get('id') || '')
  if (!id) return

  const payload = await getPayload({ config })
  await payload.delete({
    collection: 'expenses',
    id,
    overrideAccess: true,
  })

  revalidatePath('/dashboard/expenses')
  revalidatePath('/dashboard')
  revalidatePath('/dashboard/financial-report')
  revalidatePath('/cashier/expenses')
}