'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { getCurrentUser, logoutAppUser } from '@/lib/app-auth'
import { calculateLaundryOrder, type OrderPricingInput } from '@/lib/yellowbell-rates'

export async function cashierLogoutAction() {
  await logoutAppUser()
  redirect('/login')
}

export async function createOrderAction(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const customerName = String(formData.get('customerName') || '').trim()
  const contactNumber = String(formData.get('contactNumber') || '').trim()
  const category = String(formData.get('serviceCategory') || 'full-regular') as OrderPricingInput['category']
  const fulfillment = String(formData.get('fulfillment') || 'walk-in') as 'walk-in' | 'delivery'
  const deliveryAddress = String(formData.get('deliveryAddress') || '').trim()
  const paymentStatus = String(formData.get('paymentStatus') || 'paid') as 'paid' | 'unpaid'
  const paymentMethod = String(formData.get('paymentMethod') || 'cash') as 'cash' | 'gcash' | 'bank'

  const pricing = calculateLaundryOrder({
    category,
    loads: Number(formData.get('loads') || 1),
    wash: formData.get('wash') === 'on',
    dryType: (String(formData.get('dryType') || 'none') as 'none' | 'regular' | 'heavy'),
    extraDryCycles: Number(formData.get('extraDryCycles') || 0),
    folding: formData.get('folding') === 'on',
    weightKg: Number(formData.get('weightKg') || 1),
    comforterSize: (String(formData.get('comforterSize') || 'single') as 'single' | 'queen' | 'king'),
    comforterQty: Number(formData.get('comforterQty') || 1),
  })

  const payload = await getPayload({ config })
  const orderNumber = `YB-${Math.floor(1000 + Math.random() * 9000)}`

  await payload.create({
    collection: 'orders',
    overrideAccess: true,
    data: {
      orderNumber,
      customerName,
      contactNumber,
      serviceCategory: category,
      serviceSummary: pricing.summary,
      weightOrQty: pricing.weightOrQty,
      fulfillment,
      deliveryAddress: fulfillment === 'delivery' ? deliveryAddress : '',
      totalAmount: pricing.total,
      paymentStatus,
      paymentMethod,
      orderStatus: 'washing',
      recordedBy: user.name || user.email,
    },
  })

  revalidatePath('/cashier')
  revalidatePath('/dashboard')
}

export async function updateOrderStatusAction(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const id = String(formData.get('id') || '')
  const orderStatus = String(formData.get('orderStatus') || '')
  const markPaid = formData.get('markPaid') === 'true'

  const payload = await getPayload({ config })
  await payload.update({
    collection: 'orders',
    id,
    overrideAccess: true,
    data: {
      ...(orderStatus ? { orderStatus: orderStatus as 'washing' | 'ready' | 'delivering' | 'completed' } : {}),
      ...(markPaid ? { paymentStatus: 'paid' as const } : {}),
    },
  })

  revalidatePath('/cashier')
  revalidatePath('/dashboard')
}

export async function createCashierExpenseAction(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'supplies') as
    | 'supplies'
    | 'utilities'
    | 'rent'
    | 'maintenance'
    | 'misc'
  const amount = Number(formData.get('amount') || 0)
  const notes = String(formData.get('notes') || '').trim()

  if (!title || amount <= 0) return

  const payload = await getPayload({ config })
  await payload.create({
    collection: 'expenses',
    overrideAccess: true,
    data: {
      title,
      category,
      amount,
      expenseDate: new Date().toISOString().split('T')[0],
      notes,
      recordedBy: user.name || user.email,
    },
  })

  revalidatePath('/cashier')
  revalidatePath('/dashboard')
}