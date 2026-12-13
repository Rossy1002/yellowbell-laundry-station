import config from '@payload-config'
import { getPayload } from 'payload'
import PageHeader from '../../dashboard/_components/PageHeader'
import { updateOrderStatusAction } from '../actions'

export const dynamic = 'force-dynamic'

export default async function ReadyForPickupPage() {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    where: {
      orderStatus: { equals: 'ready' },
    },
    sort: '-createdAt',
    limit: 100,
  })

  const readyOrders = res.docs

  return (
    <>
      <PageHeader
        eyebrow="Counter Pickup Queue"
        title="Ready for Pickup."
        description="Folded and packed laundry loads waiting for customer claim at the counter."
      />

      <section className="overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <h2 className="text-sm font-bold">Ready Loads ({readyOrders.length})</h2>
          <p className="mt-1 text-xs text-[#998b84]">Collect any remaining balance and mark as claimed once picked up</p>
        </div>

        {/* Mobile / Tablet Stacked Cards (No Horizontal Swipe Needed) */}
        <div className="divide-y divide-[#f0eae3] lg:hidden">
          {readyOrders.length === 0 && (
            <div className="px-5 py-8 text-center text-xs text-[#998b84]">
              No orders waiting for pickup right now.
            </div>
          )}
          {readyOrders.map((order) => (
            <div key={order.id} className="space-y-3 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#80736d]">
                      {order.orderNumber}
                    </span>
                    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#c4dae8] px-2.5 py-0.5 text-[11px] font-bold text-[#2b211f]">
                      Ready for Pickup
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#2b211f]">{order.customerName}</p>
                  {order.contactNumber && (
                    <p className="mt-0.5 text-xs text-[#746863]">{order.contactNumber}</p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-[#2b211f]">₱{Number(order.totalAmount).toLocaleString()}</p>
                  <span
                    className={`mt-1 inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                    }`}
                  >
                    {order.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                  </span>
                </div>
              </div>

              <p className="rounded-xl bg-[#faf7f2] px-3 py-2 text-xs text-[#594542]">
                {order.serviceSummary}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {order.paymentStatus === 'unpaid' && (
                  <form action={updateOrderStatusAction}>
                    <input type="hidden" name="id" value={String(order.id)} />
                    <input type="hidden" name="markPaid" value="true" />
                    <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#432f2e] px-3 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#faf7f2]">
                      Collect Payment
                    </button>
                  </form>
                )}
                <form action={updateOrderStatusAction}>
                  <input type="hidden" name="id" value={String(order.id)} />
                  <input type="hidden" name="orderStatus" value="completed" />
                  <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                    Mark as Claimed
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Order #', 'Customer', 'Contact', 'Service Details', 'Total', 'Payment', 'Claim Action'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readyOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No orders waiting for pickup right now.
                  </td>
                </tr>
              )}
              {readyOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#f0eae3]">
                  <td className="whitespace-nowrap px-5 py-4 font-bold">{order.orderNumber}</td>
                  <td className="px-5 py-4 font-semibold">{order.customerName}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-[#746863]">{order.contactNumber || '—'}</td>
                  <td className="px-5 py-4 text-xs text-[#594542]">{order.serviceSummary}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-bold">₱{Number(order.totalAmount).toLocaleString()}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                        order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                      }`}
                    >
                      {order.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {order.paymentStatus === 'unpaid' && (
                        <form action={updateOrderStatusAction}>
                          <input type="hidden" name="id" value={String(order.id)} />
                          <input type="hidden" name="markPaid" value="true" />
                          <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#faf7f2]">
                            Collect Payment
                          </button>
                        </form>
                      )}
                      <form action={updateOrderStatusAction}>
                        <input type="hidden" name="id" value={String(order.id)} />
                        <input type="hidden" name="orderStatus" value="completed" />
                        <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                          Mark as Claimed
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}