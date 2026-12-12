'use client'

import { useState } from 'react'
import NewOrderForm from '../../cashier/_components/NewOrderForm'

export default function OwnerNewOrderModal() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#432f2e] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
      >
        + New Order
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#e5dcd2] bg-[#fffaf0] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#8a776d]">
                Owner Counter Entry
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-8 place-items-center rounded-xl bg-[#f2ebe2] text-sm font-bold text-[#432f2e] hover:bg-[#e5dcd2]"
              >
                ×
              </button>
            </div>
            <NewOrderForm redirectTo={null} onSuccessClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  )
}