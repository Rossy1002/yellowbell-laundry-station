'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { getCurrentUser, logoutAppUser } from '@/lib/app-auth'
import { calculateLaundryOrder, type OrderPricingInput } from '@/lib/yellowbell-rates'

export type OrderActionState = {
  error?: string
  success?: string
  orderNumber?: string
  timestamp?: number
}

function revalidateCashierAndOwner() {
  revalidatePath('/cashier')
  revalidatePath('/cashier/orders')
  revalidatePath('/cashier/ready')
  revalidatePath('/cashier/deliveries')
  revalidatePath('/cashier/expenses')
  revalidatePath('/dashboard')
  revalidatePath('/dashboard/sales-orders')
  revalidatePath('/dashboard/expenses')
  revalidatePath('/dashboard/financial-report')
}

export async function cashierLogoutAction() {
  await logoutAppUser()
  redirect('/login')
}

export async function createOrderAction(_: OrderActionState, formData: FormData): Promise<OrderActionState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session has expired. Please sign in again.', timestamp: Date.now() }

  const customerName = String(formData.get('customerName') || '').trim()
  const contactNumber = String(formData.get('contactNumber') || '').trim()
  const category = String(formData.get('serviceCategory') || 'full-regular') as OrderPricingInput['category']
  const fulfillment = String(formData.get('fulfillment') || 'walk-in') as 'walk-in' | 'delivery'
  const deliveryAddress = String(formData.get('deliveryAddress') || '').trim()
  const paymentStatus = String(formData.get('paymentStatus') || 'paid') as 'paid' | 'unpaid'
  const paymentMethod = String(formData.get('paymentMethod') || 'cash') as 'cash' | 'gcash' | 'bank'

  if (!customerName) {
    return { error: 'Customer name is required.', timestamp: Date.now() }
  }

  const pricing = calculateLaundryOrder({
    category,
    loads: Number(formData.get('loads') || 1),
    wash: formData.get('wash') === 'on',
    dryType: String(formData.get('dryType') || 'none') as 'none' | 'regular' | 'heavy',
    extraDryCycles: Number(formData.get('extraDryCycles') || 0),
    folding: formData.get('folding') === 'on',
    weightKg: Number(formData.get('weightKg') || (category === 'full-heavy' ? 5 : 7)),
    comforterSize: String(formData.get('comforterSize') || 'single') as 'single' | 'queen' | 'king',
    comforterQty: Number(formData.get('comforterQty') || 1),
  })

  const rawCustomAmount = formData.get('customAmount')
  const parsedCustomAmount =
    rawCustomAmount !== null && String(rawCustomAmount).trim() !== '' ? Number(rawCustomAmount) : NaN
  const finalTotal =
    !Number.isNaN(parsedCustomAmount) && parsedCustomAmount >= 0 ? parsedCustomAmount : pricing.total

  try {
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
        totalAmount: finalTotal,
        paymentStatus,
        paymentMethod,
        orderStatus: 'washing',
        recordedBy: user.name || user.email,
      },
    })

    revalidateCashierAndOwner()
    return {
      success: `Order ${orderNumber} has been recorded successfully.`,
      orderNumber,
      timestamp: Date.now(),
    }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to record order. Please try again.',
      timestamp: Date.now(),
    }
  }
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

  revalidateCashierAndOwner()
}

export async function updateOrderDetailsAction(formData: FormData): Promise<OrderActionState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session has expired. Please sign in again.', timestamp: Date.now() }

  const id = String(formData.get('id') || '')
  const customerName = String(formData.get('customerName') || '').trim()
  const contactNumber = String(formData.get('contactNumber') || '').trim()
  const serviceSummary = String(formData.get('serviceSummary') || '').trim()
  const weightOrQty = Math.max(1, Number(formData.get('weightOrQty') || 1))
  const totalAmount = Math.max(0, Number(formData.get('totalAmount') || 0))
  const fulfillment = String(formData.get('fulfillment') || 'walk-in') as 'walk-in' | 'delivery'
  const deliveryAddress = String(formData.get('deliveryAddress') || '').trim()
  const paymentStatus = String(formData.get('paymentStatus') || 'paid') as 'paid' | 'unpaid'
  const paymentMethod = String(formData.get('paymentMethod') || 'cash') as 'cash' | 'gcash' | 'bank'
  const orderStatus = String(formData.get('orderStatus') || 'washing') as
    | 'washing'
    | 'ready'
    | 'delivering'
    | 'completed'

  if (!id || !customerName) {
    return { error: 'Customer name is required.', timestamp: Date.now() }
  }

  try {
    const payload = await getPayload({ config })
    const existing = await payload.findByID({
      collection: 'orders',
      id,
      overrideAccess: true,
    })

    // Cashiers cannot edit completed orders; Shop Owners can edit any order
    if (existing?.orderStatus === 'completed' && user.role !== 'owner') {
      return { error: 'Completed orders are locked and cannot be edited by staff.', timestamp: Date.now() }
    }

    await payload.update({
      collection: 'orders',
      id,
      overrideAccess: true,
      data: {
        customerName,
        contactNumber,
        serviceSummary,
        weightOrQty,
        totalAmount,
        fulfillment,
        deliveryAddress: fulfillment === 'delivery' ? deliveryAddress : '',
        paymentStatus,
        paymentMethod,
        orderStatus,
      },
    })

    revalidateCashierAndOwner()
    return { success: 'Order details updated successfully.', timestamp: Date.now() }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to update order.',
      timestamp: Date.now(),
    }
  }
}

export async function deleteOrderAction(formData: FormData): Promise<OrderActionState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session has expired. Please sign in again.', timestamp: Date.now() }

  if (user.role !== 'owner') {
    return { error: 'Only the Shop Owner is authorized to delete orders.', timestamp: Date.now() }
  }

  const id = String(formData.get('id') || '')
  if (!id) return { error: 'Invalid order ID.', timestamp: Date.now() }

  try {
    const payload = await getPayload({ config })
    await payload.delete({
      collection: 'orders',
      id,
      overrideAccess: true,
    })

    revalidateCashierAndOwner()
    return { success: 'Order has been permanently deleted.', timestamp: Date.now() }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Unable to delete order.',
      timestamp: Date.now(),
    }
  }
}

export async function createCashierExpenseAction(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const title = String(formData.get('title') || '').trim()
  const rawCategory = String(formData.get('category') || 'supplies')
  const allowedCashierCategories = ['electricity', 'utilities', 'supplies', 'fuel', 'maintenance', 'misc']
  const category = allowedCashierCategories.includes(rawCategory) ? rawCategory : 'misc'
  const amount = Number(formData.get('amount') || 0)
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
      expenseDate: new Date().toISOString().split('T')[0],
      notes,
      recordedBy: user.name || user.email,
    },
  })

  revalidateCashierAndOwner()
}