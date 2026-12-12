'use client'

import { useRouter } from 'next/navigation'
import { useActionState, useEffect, useState } from 'react'
import { calculateLaundryOrder, type OrderPricingInput } from '@/lib/yellowbell-rates'
import { createOrderAction, type OrderActionState } from '../actions'

const initialState: OrderActionState = {}

export default function NewOrderForm({
  redirectTo = '/cashier',
  onSuccessClose,
}: {
  redirectTo?: string | null
  onSuccessClose?: () => void
}) {
  const router = useRouter()
  const [state, formAction, isPending] = useActionState(createOrderAction, initialState)

  const [category, setCategory] = useState<OrderPricingInput['category']>('full-regular')
  const [loads, setLoads] = useState(1)
  const [wash, setWash] = useState(true)
  const [dryType, setDryType] = useState<'none' | 'regular' | 'heavy'>('regular')
  const [extraDryCycles, setExtraDryCycles] = useState(0)
  const [folding, setFolding] = useState(false)
  const [weightKg, setWeightKg] = useState(7)
  const [comforterSize, setComforterSize] = useState<'single' | 'queen' | 'king'>('single')
  const [comforterQty, setComforterQty] = useState(1)
  const [fulfillment, setFulfillment] = useState<'walk-in' | 'delivery'>('walk-in')
  const [paymentStatus, setPaymentStatus] = useState<'paid' | 'unpaid'>('paid')

  const [modal, setModal] = useState<{ type: 'ok' | 'err'; title: string; message: string } | null>(null)

  useEffect(() => {
    if (state?.success) {
      setModal({ type: 'ok', title: 'Order Recorded', message: state.success })
    } else if (state?.error) {
      setModal({ type: 'err', title: 'Unable to Record Order', message: state.error })
    }
  }, [state])

  function handleModalDone() {
    const wasSuccess = modal?.type === 'ok'
    setModal(null)
    if (wasSuccess) {
      if (onSuccessClose) onSuccessClose()
      if (redirectTo) {
        router.push(redirectTo)
      } else {
        router.refresh()
      }
    }
  }

  const computed = calculateLaundryOrder({
    category,
    loads,
    wash,
    dryType,
    extraDryCycles,
    folding,
    weightKg,
    comforterSize,
    comforterQty,
  })

  return (
    <>
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={handleModalDone}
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
              onClick={handleModalDone}
              className="mt-6 w-full rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <form action={formAction} autoComplete="off" className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#eee7df] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#2b211f]">New Laundry Order</h2>
            <p className="mt-0.5 text-xs text-[#998b84]">Auto-computes based on official Yellowbell rates</p>
          </div>
          <span className="rounded-full bg-[#ffec00] px-3 py-1 text-xs font-extrabold text-[#432f2e]">POS Entry</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Customer Name *</span>
            <input name="customerName" required placeholder="e.g. Maria Santos" className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Contact Number</span>
            <input name="contactNumber" placeholder="09XX-XXX-XXXX" className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]" />
          </label>
        </div>

        {/* Service Category */}
        <div className="mt-4">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Service Category</span>
          <input type="hidden" name="serviceCategory" value={category} />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ['full-regular', 'Full Service (Regular)'],
              ['full-heavy', 'Bedsheets / Jeans'],
              ['self-service', 'Self Service'],
              ['comforter', 'Comforter'],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setCategory(val as OrderPricingInput['category'])}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                  category === val ? 'border-[#432f2e] bg-[#432f2e] text-white' : 'border-[#e5dcd2] bg-[#faf7f2] text-[#594542] hover:bg-[#f2ebe2]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Service Options */}
        <div className="mt-4 rounded-xl bg-[#faf7f2] p-4">
          {category === 'full-regular' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold text-[#2b211f]">Weight (kg) — 7kg &amp; below: ₱175 • 8kg max/load: ₱200</p>
                <p className="text-[11px] text-[#80736d]">Loads over 8kg automatically split into additional loads.</p>
              </div>
              <input
                type="number"
                step="0.5"
                min="0.5"
                name="weightKg"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-28 rounded-xl border border-[#d9cec1] bg-white px-3 py-2 text-sm font-bold"
              />
            </div>
          )}

          {category === 'full-heavy' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold text-[#2b211f]">Weight (kg) — ₱200 per 5kg max load</p>
                <p className="text-[11px] text-[#80736d]">For bedsheets, jeans, and heavy mixed clothing.</p>
              </div>
              <input
                type="number"
                step="0.5"
                min="0.5"
                name="weightKg"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-28 rounded-xl border border-[#d9cec1] bg-white px-3 py-2 text-sm font-bold"
              />
            </div>
          )}

          {category === 'self-service' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2b211f]">Number of Loads</span>
                <input
                  type="number"
                  min="1"
                  name="loads"
                  value={loads}
                  onChange={(e) => setLoads(Number(e.target.value))}
                  className="w-24 rounded-xl border border-[#d9cec1] bg-white px-3 py-1.5 text-sm font-bold"
                />
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <label className="flex items-center gap-2 rounded-lg border border-[#d9cec1] bg-white px-3 py-2 font-semibold">
                  <input type="checkbox" name="wash" checked={wash} onChange={(e) => setWash(e.target.checked)} />
                  Wash (₱65)
                </label>
                <label className="flex items-center gap-2 rounded-lg border border-[#d9cec1] bg-white px-3 py-2 font-semibold">
                  <input type="checkbox" name="folding" checked={folding} onChange={(e) => setFolding(e.target.checked)} />
                  Folding (₱30)
                </label>
                <select
                  name="dryType"
                  value={dryType}
                  onChange={(e) => setDryType(e.target.value as 'none' | 'regular' | 'heavy')}
                  className="rounded-lg border border-[#d9cec1] bg-white px-3 py-2 font-semibold"
                >
                  <option value="none">No Dry (₱0)</option>
                  <option value="regular">Regular Dry 30m (₱60)</option>
                  <option value="heavy">Heavy Dry 30m (₱70)</option>
                </select>
                <label className="flex items-center gap-2 rounded-lg border border-[#d9cec1] bg-white px-3 py-2 font-semibold">
                  Extra Dry 10m (₱25):
                  <input
                    type="number"
                    min="0"
                    name="extraDryCycles"
                    value={extraDryCycles}
                    onChange={(e) => setExtraDryCycles(Number(e.target.value))}
                    className="w-14 rounded border border-[#d9cec1] px-2 py-0.5 text-center"
                  />
                </label>
              </div>
            </div>
          )}

          {category === 'comforter' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-[#2b211f]">Comforter Size</span>
                <select
                  name="comforterSize"
                  value={comforterSize}
                  onChange={(e) => setComforterSize(e.target.value as 'single' | 'queen' | 'king')}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3 py-2 text-sm font-semibold"
                >
                  <option value="single">Single — ₱200 / pc</option>
                  <option value="queen">Queen — ₱250 / pc</option>
                  <option value="king">King — ₱300 / pc</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-[#2b211f]">Quantity (pcs)</span>
                <input
                  type="number"
                  min="1"
                  name="comforterQty"
                  value={comforterQty}
                  onChange={(e) => setComforterQty(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3 py-2 text-sm font-bold"
                />
              </label>
            </div>
          )}
        </div>

        {/* Fulfillment & Payment */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Fulfillment</span>
            <select
              name="fulfillment"
              value={fulfillment}
              onChange={(e) => setFulfillment(e.target.value as 'walk-in' | 'delivery')}
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3 py-2.5 text-xs font-bold"
            >
              <option value="walk-in">Walk-in / Pickup</option>
              <option value="delivery">Free Pickup &amp; Delivery (₱0)</option>
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Payment Status</span>
            <select
              name="paymentStatus"
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value as 'paid' | 'unpaid')}
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3 py-2.5 text-xs font-bold"
            >
              <option value="paid">Paid Now (Revenue)</option>
              <option value="unpaid">Unpaid (Accounts Receivable)</option>
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Payment Method</span>
            <select
              name="paymentMethod"
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3 py-2.5 text-xs font-bold"
            >
              <option value="cash">Cash</option>
              <option value="gcash">GCash</option>
              <option value="bank">Bank Transfer</option>
            </select>
          </div>
        </div>

        {fulfillment === 'delivery' && (
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">
              Free Delivery Address &amp; Landmark *
            </span>
            <input
              name="deliveryAddress"
              required
              placeholder="Street, Barangay, Landmark (Free Delivery — ₱0)"
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
        )}

        {/* Live Total Bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#feefb8] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">Computed Total ({computed.summary})</p>
            <p className="mt-1 text-3xl font-black tracking-tight text-[#432f2e]">₱{computed.total.toLocaleString()}</p>
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-[#432f2e] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#2b211f] disabled:opacity-50 sm:w-auto"
          >
            {isPending ? 'Recording...' : 'Save & Record Order →'}
          </button>
        </div>
      </form>
    </>
  )
}