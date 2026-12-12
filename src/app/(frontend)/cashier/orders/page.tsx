import config from '@payload-config'
import { getPayload } from 'payload'
import { formatServiceSummary } from '@/lib/yellowbell-rates'
import PageHeader from '../../dashboard/_components/PageHeader'
import EditOrderModal, { type EditableOrder } from '../_components/EditOrderModal'
import { updateOrderStatusAction } from '../actions'

export const dynamic = 'force-dynamic'

const STATUS_LABELS: Record<string, { label: string; badge: string }> = {
  washing: { label: 'In Progress', badge: 'bg-[#feefb8] text-[#432f2e]' },
  ready: { label: 'Ready for Pickup', badge: 'bg-[#c4dae8] text-[#2b211f]' },
  delivering: { label: 'Out for Delivery', badge: 'bg-[#e8dff5] text-[#3f2c59]' },
  completed: { label: 'Completed', badge: 'bg-[#e8e0d6] text-[#594542]' },
}

export default async function CashierAllOrdersPage() {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    sort: '-createdAt',
    limit: 200,
  })

  const allOrders = (res.docs as EditableOrder[]).map((o) => ({
    ...o,
    serviceSummary: formatServiceSummary(o.serviceSummary),
  }))
  const activeOrders = allOrders.filter((o) => o.orderStatus !== 'completed')
  const completedOrders = allOrders.filter((o) => o.orderStatus === 'completed')

  return (
    <>
      <PageHeader
        eyebrow="Order Records"
        title="All Laundry Orders."
        description="Edit ongoing orders at the top. Completed orders are locked as read-only records below."
      />

      {/* TOP SECTION: ACTIVE ORDERS (CAN EDIT, NO DELETE) */}
      <section className="overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="flex items-center justify-between border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-sm font-bold text-[#2b211f]">Active Orders ({activeOrders.length})</h2>
            <p className="mt-1 text-xs text-[#998b84]">Click Edit to update order details, payment, or load progress</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Order #', 'Customer', 'Service Details', 'Fulfillment', 'Total', 'Payment', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No active orders found.
                  </td>
                </tr>
              )}
              {activeOrders.map((order) => {
                const statusInfo = STATUS_LABELS[order.orderStatus] || {
                  label: order.orderStatus,
                  badge: 'bg-[#f5f0ea] text-[#432f2e]',
                }
                return (
                  <tr key={order.id} className="border-t border-[#f0eae3]">
                    <td className="px-5 py-4 font-bold">{order.orderNumber}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{order.customerName}</p>
                      {order.deliveryAddress && <p className="text-xs text-[#80736d]">{order.deliveryAddress}</p>}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#594542]">{order.serviceSummary}</td>
                    <td className="px-5 py-4 text-xs font-semibold">
                      {order.fulfillment === 'delivery' ? 'Free Delivery' : 'Walk-in'}
                    </td>
                    <td className="px-5 py-4 font-bold">₱{Number(order.totalAmount).toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                        }`}
                      >
                        {order.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusInfo.badge}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <EditOrderModal order={order} />
                        <form action={updateOrderStatusAction}>
                          <input type="hidden" name="id" value={String(order.id)} />
                          <input type="hidden" name="orderStatus" value="completed" />
                          <button className="rounded-lg bg-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                            Complete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* BOTTOM SECTION: COMPLETED ORDERS (READ-ONLY) */}
      <section className="mt-8 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-[#faf7f2]/70 shadow-[0_8px_30px_rgba(67,47,46,.03)]">
        <div className="border-b border-[#e5dcd2] px-5 py-5 sm:px-6">
          <h2 className="text-sm font-bold text-[#594542]">Completed Orders — Read Only ({completedOrders.length})</h2>
          <p className="mt-1 text-xs text-[#998b84]">Claimed and finalized orders cannot be edited or deleted</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm text-[#594542]">
            <thead className="bg-[#f3ede4] text-[10px] uppercase tracking-[0.14em] text-[#8a776d]">
              <tr>
                {['Order #', 'Customer', 'Service Details', 'Fulfillment', 'Total', 'Payment', 'Status'].map((h) => (
                  <th key={h} className="px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {completedOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No completed orders yet.
                  </td>
                </tr>
              )}
              {completedOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#e8e0d6]">
                  <td className="px-5 py-4 font-bold">{order.orderNumber}</td>
                  <td className="px-5 py-4 font-semibold">{order.customerName}</td>
                  <td className="px-5 py-4 text-xs">{order.serviceSummary}</td>
                  <td className="px-5 py-4 text-xs">{order.fulfillment === 'delivery' ? 'Free Delivery' : 'Walk-in'}</td>
                  <td className="px-5 py-4 font-bold">₱{Number(order.totalAmount).toLocaleString()}</td>
                  <td className="px-5 py-4 text-xs font-bold uppercase">{order.paymentStatus}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#e8e0d6] px-2.5 py-1 text-xs font-bold text-[#594542]">
                      Completed
                    </span>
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