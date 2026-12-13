'use client'

import { useState, useTransition } from 'react'
import { EXPENSE_CATEGORY_LABELS } from '@/collections/Expenses'
import { updateExpenseAction } from '../actions'

export type EditableExpense = {
  id: string | number
  title: string
  category: string
  amount: number
  expenseDate: string
  notes?: string | null
}

const ALL_CATEGORIES = Object.entries(EXPENSE_CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}))

export default function EditExpenseModal({ expense }: { expense: EditableExpense }) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await updateExpenseAction(formData)
      setOpen(false)
    })
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#d9cec1] bg-[#faf7f2] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#eee7dd]"
      >
        Edit
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#e5dcd2] bg-[#fffdf8] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eee7df] pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#80736d]">Owner Action</p>
                <h3 className="text-base font-bold text-[#2b211f]">Edit Expense Entry</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg px-2.5 py-1 text-xs font-bold text-[#80736d] hover:bg-[#f3ede4]"
              >
                ✕
              </button>
            </div>

            <form action={handleSubmit} className="mt-4 space-y-4">
              <input type="hidden" name="id" value={String(expense.id)} />

              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Expense Item *
                </span>
                <input
                  name="title"
                  required
                  defaultValue={expense.title}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                    Category
                  </span>
                  <select
                    name="category"
                    defaultValue={expense.category}
                    className="w-full rounded-xl border border-[#d9cec1] bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:border-[#432f2e]"
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                    Amount (₱) *
                  </span>
                  <input
                    name="amount"
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    defaultValue={expense.amount}
                    className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#432f2e]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6f625b]">
                  Expense Date *
                </span>
                <input
                  name="expenseDate"
                  type="date"
                  required
                  defaultValue={expense.expenseDate}
                  className="w-full rounded-xl border border-[#d9cec1] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#d9cec1] px-4 py-2.5 text-xs font-bold text-[#594542] hover:bg-[#f5f0ea]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-xl bg-[#432f2e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#2b211f] disabled:opacity-50"
                >
                  {isPending ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}