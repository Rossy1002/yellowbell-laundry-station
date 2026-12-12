'use client'

import { useState } from 'react'
import { updateOrderDetailsAction } from '../actions'

export type EditableOrder = {
  id: string | number
  orderNumber: string
  customerName: string
  contactNumber?: string | null
  serviceSummary: string
  weightOrQty: number
  fulfillment: 'walk-in' | 'delivery'
  deliveryAddress?: string | null
  totalAmount: number
  paymentStatus: 'paid' | 'unpaid'
  paymentMethod?: 'cash' | 'gcash' | 'bank' | null
  orderStatus: 'washing' | 'ready' | 'delivering' | 'completed'
}

export default function EditOrderModal({
  order,
  titleLabel = 'Edit Active Order',
}: {
  order: EditableOrder
  titleLabel?: string
}) {
  const [open, setOpen] = useState(false)
  const [fulfillment, setFulfillment] = useState<'walk-in' | 'delivery'>(order.fulfillment)
  const [modal, setModal] = useState<{ type: 'ok' | 'err'; title: string; message: string } | null>(null)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg border border-[#d9cec1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#432f2e] transition hover:bg-[#f7f3ed]"
      >
        Edit
      </button>

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModal(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#e5dcd2] bg-[#fcfaf7] p-7 text-center shadow-2xl"
          >
            <div
              className={`mx-auto flex size-14 items-center justify-center rounded-2xl ${
                modal.type === 'ok' ? 'bg-[#feefb8] text-[#432f2e]' : 'bg-red-100 text-red-700'
              }`}
            >
              {modal.type === 'ok' ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-7">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-7">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-[#2b211f]">{modal.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#70645e]">{modal.message}</p>

            <button
              type="button"
              onClick={() => setModal(null)}
              className="mt-6 w-full rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#e5dcd2] bg-[#fffdf8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#efe8df] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a776d]">{titleLabel}</p>
                <h3 className="text-xl font-bold text-[#2b211f]">{order.orderNumber}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-9 place-items-center rounded-xl bg-[#f2ebe2] text-sm font-bold text-[#432f2e]"
              >
                ×
              </button>
            </div>

            <form
              action={async (formData) => {
                const res = await updateOrderDetailsAction(formData)
                setOpen(false)
                if (res?.error) {
                  setModal({ type: 'err', title: 'Update Failed', message: res.error })
                } else {
                  setModal({
                    type: 'ok',
                    title: 'Changes Saved',
                    message: res?.success || 'Order details updated successfully.',
                  })
                }
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <input type="hidden" name="id" value={String(order.id)} />

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Customer Name *
                </span>
                <input
                  name="customerName"
                  defaultValue={order.customerName}
                  required
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Contact Number
                </span>
                <input
                  name="contactNumber"
                  defaultValue={order.contactNumber || ''}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Service Summary
                </span>
                <input
                  name="serviceSummary"
                  defaultValue={order.serviceSummary}
                  required
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Weight (kg) / Qty
                </span>
                <input
                  name="weightOrQty"
                  type="number"
                  min={1}
                  step="0.1"
                  defaultValue={order.weightOrQty}
                  required
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Total Amount (₱)
                </span>
                <input
                  name="totalAmount"
                  type="number"
                  min={0}
                  step="0.01"
                  defaultValue={order.totalAmount}
                  required
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Fulfillment
                </span>
                <select
                  name="fulfillment"
                  value={fulfillment}
                  onChange={(e) => setFulfillment(e.target.value as 'walk-in' | 'delivery')}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                >
                  <option value="walk-in">Walk-in / Counter Pickup</option>
                  <option value="delivery">Free Pickup &amp; Delivery</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Load Status
                </span>
                <select
                  name="orderStatus"
                  defaultValue={order.orderStatus}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                >
                  <option value="washing">In Progress</option>
                  <option value="ready">Ready for Pickup</option>
                  <option value="delivering">Out for Delivery</option>
                  <option value="completed">Completed</option>
                </select>
              </label>

              {fulfillment === 'delivery' && (
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                    Delivery Address
                  </span>
                  <input
                    name="deliveryAddress"
                    defaultValue={order.deliveryAddress || ''}
                    placeholder="Street / Barangay / Landmark"
                    className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                  />
                </label>
              )}

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Payment Status
                </span>
                <select
                  name="paymentStatus"
                  defaultValue={order.paymentStatus}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                >
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Payment Method
                </span>
                <select
                  name="paymentMethod"
                  defaultValue={order.paymentMethod || 'cash'}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                >
                  <option value="cash">Cash</option>
                  <option value="gcash">GCash</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </label>

              <div className="mt-2 flex items-center justify-end gap-3 border-t border-[#efe8df] pt-4 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#d9cec1] px-4 py-2.5 text-xs font-bold text-[#594542] hover:bg-[#f7f3ed]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#432f2e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#2b211f]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}