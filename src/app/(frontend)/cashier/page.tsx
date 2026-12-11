import config from '@payload-config'
import { getPayload } from 'payload'
import PageHeader from '../dashboard/_components/PageHeader'
import NewOrderForm from './_components/NewOrderForm'
import { updateOrderStatusAction } from './actions'

export const dynamic = 'force-dynamic'

export default async function CashierDashboardPage() {
  let orders: Array<{
    id: string | number
    orderNumber: string
    customerName: string
    deliveryAddress?: string | null
    serviceSummary: string
    fulfillment: 'walk-in' | 'delivery'
    totalAmount: number
    paymentStatus: 'paid' | 'unpaid'
    orderStatus: 'washing' | 'ready' | 'delivering' | 'completed'
  }> = []
  let loadError = ''

  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'orders',
      overrideAccess: true,
      sort: '-createdAt',
      limit: 25,
    })
    orders = res.docs as typeof orders
  } catch (err) {
    loadError = err instanceof Error ? err.message : String(err)
  }

  const paidTotal = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const unpaidOrders = orders.filter((o) => o.paymentStatus === 'unpaid')
  const unpaidTotal = unpaidOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
  const activeLoads = orders.filter((o) => o.orderStatus !== 'completed').length

  const shiftCards = [
    { label: 'Total Orders Logged', value: `${orders.length}`, note: 'recorded in system', tone: 'bg-[#432f2e] text-white' },
    { label: 'Active Loads', value: `${activeLoads}`, note: 'washing / ready / delivery', tone: 'bg-[#c4dae8] text-[#2b211f]' },
    { label: 'Cash / Paid Collected', value: `₱${paidTotal.toLocaleString()}`, note: 'paid orders', tone: 'bg-[#feefb8] text-[#2b211f]' },
    { label: 'For Collection (AR)', value: `₱${unpaidTotal.toLocaleString()}`, note: `${unpaidOrders.length} unpaid orders`, tone: 'bg-white text-[#2b211f]' },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Counter Operations"
        title="Yellowbell Counter POS."
        description="Encode walk-in or free delivery laundry orders and update load statuses."
      />

      {loadError && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800">
          Orders load error: {loadError}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shiftCards.map((card) => (
          <article key={card.label} className={`rounded-2xl border border-[#432f2e]/10 p-5 shadow-[0_8px_30px_rgba(67,47,46,.06)] ${card.tone}`}>
            <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-65">{card.label}</p>
            <p className="mt-5 text-3xl font-bold tracking-[-0.05em]">{card.value}</p>
            <p className="mt-2 text-xs opacity-65">{card.note}</p>
          </article>
        ))}
      </section>

      <section className="mt-6">
        <NewOrderForm />
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <h2 className="text-sm font-bold">Order Queue &amp; Status Updates</h2>
          <p className="mt-1 text-xs text-[#998b84]">Update laundry progress or mark unpaid orders as collected</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Order #', 'Customer', 'Service Details', 'Fulfillment', 'Total', 'Payment', 'Status Action'].map((h) => (
                  <th key={h} className="px-5 py-3 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No laundry orders recorded yet. Use the form above to encode the first order.
                  </td>
                </tr>
              )}
              {orders.map((order) => (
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
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                    }`}>
                      {order.paymentStatus === 'paid' ? 'Paid' : 'Unpaid (AR)'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {order.paymentStatus === 'unpaid' && (
                        <form action={updateOrderStatusAction}>
                          <input type="hidden" name="id" value={String(order.id)} />
                          <input type="hidden" name="markPaid" value="true" />
                          <button className="rounded-lg bg-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                            Collect Payment
                          </button>
                        </form>
                      )}
                      {order.orderStatus !== 'completed' && (
                        <form action={updateOrderStatusAction}>
                          <input type="hidden" name="id" value={String(order.id)} />
                          <input
                            type="hidden"
                            name="orderStatus"
                            value={
                              order.orderStatus === 'washing'
                                ? order.fulfillment === 'delivery'
                                  ? 'delivering'
                                  : 'ready'
                                : 'completed'
                            }
                          />
                          <button className="rounded-lg border border-[#d9cec1] bg-[#faf7f2] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#eee7dd]">
                            {order.orderStatus === 'washing'
                              ? order.fulfillment === 'delivery'
                                ? 'Out for Delivery'
                                : 'Mark Ready'
                              : 'Complete'}
                          </button>
                        </form>
                      )}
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