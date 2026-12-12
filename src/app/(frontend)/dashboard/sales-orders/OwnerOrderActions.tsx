'use client'

import { useState } from 'react'
import EditOrderModal, { type EditableOrder } from '../../cashier/_components/EditOrderModal'
import { deleteOrderAction } from '../../cashier/actions'

export default function OwnerOrderActions({ order }: { order: EditableOrder }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [resultModal, setResultModal] = useState<{ type: 'ok' | 'err'; title: string; message: string } | null>(null)

  async function handleConfirmDelete() {
    setDeleting(true)
    const fd = new FormData()
    fd.append('id', String(order.id))
    const res = await deleteOrderAction(fd)
    setDeleting(false)
    setConfirmOpen(false)

    if (res?.error) {
      setResultModal({ type: 'err', title: 'Delete Failed', message: res.error })
    } else {
      setResultModal({
        type: 'ok',
        title: 'Order Deleted',
        message: `${order.orderNumber} (${order.customerName}) has been removed and totals have been updated.`,
      })
    }
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <EditOrderModal order={order} titleLabel="Edit Order" />
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100"
        >
          Delete
        </button>
      </div>

      {/* Confirm Delete Modal */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => !deleting && setConfirmOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#e5dcd2] bg-[#fcfaf7] p-7 text-center shadow-2xl"
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-7"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-[#2b211f]">Delete Order {order.orderNumber}?</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#70645e]">
              This will permanently remove <strong>{order.customerName}</strong>&apos;s order (₱
              {Number(order.totalAmount).toLocaleString()}) and deduct it from revenue and order counts.
            </p>

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmOpen(false)}
                className="w-1/2 rounded-xl border border-[#d9cec1] bg-white px-4 py-3 text-sm font-bold text-[#594542] transition hover:bg-[#f5f0ea] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="w-1/2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Result Notification Modal */}
      {resultModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setResultModal(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2b211f]/40 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#e5dcd2] bg-[#fcfaf7] p-7 text-center shadow-2xl"
          >
            <div
              className={`mx-auto flex size-14 items-center justify-center rounded-2xl ${
                resultModal.type === 'ok' ? 'bg-[#feefb8] text-[#432f2e]' : 'bg-red-100 text-red-700'
              }`}
            >
              {resultModal.type === 'ok' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-7"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-7"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-[#2b211f]">{resultModal.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#70645e]">{resultModal.message}</p>

            <button
              type="button"
              onClick={() => setResultModal(null)}
              className="mt-6 w-full rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  )
}