'use client'

import { useState } from 'react'
import { OWNER_EXPENSE_CATEGORIES } from '@/collections/Expenses'
import { createOwnerExpenseAction } from './actions'

export default function AddExpenseModal() {
  const [open, setOpen] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#432f2e] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#2b211f]"
      >
        + Add expense
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#e5dcd2] bg-[#fffdf8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#efe8df] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a776d]">Shop Cash Outflow</p>
                <h3 className="text-xl font-bold text-[#2b211f]">Record Shop Expense</h3>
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
                await createOwnerExpenseAction(formData)
                setOpen(false)
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Expense Description / Vendor *
                </span>
                <input
                  name="title"
                  required
                  placeholder="e.g. Monthly Electricity Bill, Staff Payroll, Detergent"
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Category *
                </span>
                <select
                  name="category"
                  defaultValue="electricity"
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#432f2e]"
                >
                  {OWNER_EXPENSE_CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Amount (₱) *
                </span>
                <input
                  name="amount"
                  type="number"
                  step="0.01"
                  min="1"
                  required
                  placeholder="0.00"
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Expense Date *
                </span>
                <input
                  name="expenseDate"
                  type="date"
                  defaultValue={today}
                  required
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Notes (Optional)
                </span>
                <input
                  name="notes"
                  placeholder="Receipt # or remarks"
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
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
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}