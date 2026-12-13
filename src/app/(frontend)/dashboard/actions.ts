'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { logoutAppUser } from '@/lib/app-auth'

export async function logoutAction() {
  await logoutAppUser()
  redirect('/')
}

export async function updateExpenseAction(formData: FormData) {
  const id = String(formData.get('id') || '').trim()
  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'misc').trim()
  const amount = Number(formData.get('amount') || 0)
  const expenseDate = String(formData.get('expenseDate') || '').trim()

  if (!id || !title || amount <= 0) return

  const payload = await getPayload({ config })
  await payload.update({
    collection: 'expenses',
    id: Number.isNaN(Number(id)) ? id : Number(id),
    overrideAccess: true,
    data: {
      title,
      category: category as any,
      amount,
      ...(expenseDate ? { expenseDate } : {}),
    },
  })

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/expenses')
  revalidatePath('/dashboard/reports')
  revalidatePath('/cashier/expenses')
}