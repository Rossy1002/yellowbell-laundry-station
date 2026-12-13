import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import PageHeader from '../dashboard/_components/PageHeader'
import { updateOrderStatusAction } from './actions'

export const dynamic = 'force-dynamic'

type OrderRow = {
  id: string | number
  orderNumber: string
  customerName: string
  deliveryAddress?: string | null
  serviceSummary: string
  fulfillment: 'walk-in' | 'delivery'
  totalAmount: number
  paymentStatus: 'paid' | 'unpaid'
  orderStatus: 'washing' | 'ready' | 'delivering' | 'completed'
  createdAt?: string
}

export default async function CashierDashboardPage() {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    sort: '-createdAt',
    limit: 100,
  })
  const orders = res.docs as OrderRow[]

  const paidTotal = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const unpaidOrders = orders.filter((o) => o.paymentStatus === 'unpaid')
  const unpaidTotal = unpaidOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const activeOrders = orders.filter((o) => o.orderStatus !== 'completed')
  const recentFiveActive = activeOrders.slice(0, 5)
  const readyCount = orders.filter((o) => o.orderStatus === 'ready').length
  const deliveryCount = orders.filter((o) => o.fulfillment === 'delivery' && o.orderStatus !== 'completed').length

  // Build 7-day daily sales & order count chart data
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const iso = d.toISOString().split('T')[0]
    const label = d.toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric' })
    const dayOrders = orders.filter((o) => (o.createdAt || '').startsWith(iso))
    const revenue = dayOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
    return { iso, label, count: dayOrders.length, revenue }
  })
  const maxRevenue = Math.max(...days.map((d) => d.revenue), 200)

  const shiftCards = [
    { label: 'Active Loads', value: `${activeOrders.length}`, note: 'in progress / ready / delivery', tone: 'bg-[#432f2e] text-white' },
    { label: 'Ready for Pickup', value: `${readyCount}`, note: 'awaiting customer pickup', tone: 'bg-[#c4dae8] text-[#2b211f]' },
    { label: 'For Delivery', value: `${deliveryCount}`, note: 'active delivery orders', tone: 'bg-[#feefb8] text-[#2b211f]' },
    { label: 'Cash / Paid Collected', value: `₱${paidTotal.toLocaleString()}`, note: `₱${unpaidTotal.toLocaleString()} unpaid AR`, tone: 'bg-white text-[#2b211f]' },
  ]

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          eyebrow="Counter Operations"
          title="Counter Overview."
          description="Monitor daily shop activity, track active laundry loads, and manage counter queues."
        />
        <Link
          href="/cashier/new-order"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#432f2e] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
        >
          + New Order
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shiftCards.map((card) => (
          <article key={card.label} className={`rounded-2xl border border-[#432f2e]/10 p-5 shadow-[0_8px_30px_rgba(67,47,46,.06)] ${card.tone}`}>
            <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-65">{card.label}</p>
            <p className="mt-5 text-3xl font-bold tracking-[-0.05em]">{card.value}</p>
            <p className="mt-2 text-xs opacity-65">{card.note}</p>
          </article>
        ))}
      </section>

      {/* 7-Day Orders & Sales Graph */}
      <section className="mt-6 rounded-2xl border border-[#e5dcd2] bg-white p-6 shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#2b211f]">7-Day Counter Volume &amp; Sales</h2>
            <p className="mt-1 text-xs text-[#998b84]">Daily order totals recorded over the past 7 days</p>
          </div>
          <span className="whitespace-nowrap rounded-full bg-[#faf7f2] px-3 py-1 text-xs font-bold text-[#594542]">
            {orders.length} Total Logged Orders
          </span>
        </div>

        <div className="grid h-48 grid-cols-7 items-end gap-2 border-b border-[#efe8df] pb-3 sm:gap-3">
          {days.map((day) => {
            const heightPct = day.revenue > 0 ? Math.max(14, Math.round((day.revenue / maxRevenue) * 100)) : 6
            return (
              <div key={day.iso} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-[10px] font-bold text-[#432f2e] sm:text-[11px]">
                  {day.revenue > 0 ? `₱${day.revenue.toLocaleString()}` : '₱0'}
                </span>
                <div
                  title={`${day.label}: ${day.count} order(s) • ₱${day.revenue.toLocaleString()}`}
                  style={{ height: `${heightPct}%` }}
                  className={`w-full max-w-[44px] rounded-t-xl transition-all ${
                    day.revenue > 0 ? 'bg-[#432f2e]' : 'bg-[#efe8df]'
                  }`}
                />
              </div>
            )
          })}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2 text-center sm:gap-3">
          {days.map((day) => (
            <div key={day.iso}>
              <p className="text-[11px] font-bold text-[#594542]">{day.label.split(',')[0]}</p>
              <p className="text-[10px] text-[#998b84]">{day.count} ord</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Recent Active Orders */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-sm font-bold">5 Recent Active Orders</h2>
            <p className="mt-1 text-xs text-[#998b84]">
              Latest ongoing laundry loads (completed orders are automatically moved to All Orders)
            </p>
          </div>
          <Link href="/cashier/orders" className="whitespace-nowrap text-xs font-bold text-[#432f2e] underline-offset-4 hover:underline">
            View All Orders →
          </Link>
        </div>

        {/* Mobile / Tablet Stacked Cards (No Horizontal Swipe Needed) */}
        <div className="divide-y divide-[#f0eae3] lg:hidden">
          {recentFiveActive.length === 0 && (
            <div className="px-5 py-8 text-center text-xs text-[#998b84]">
              No active laundry orders right now. Click <strong>+ New Order</strong> to record one.
            </div>
          )}
          {recentFiveActive.map((order) => (
            <div key={order.id} className="space-y-3 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#80736d]">
                      {order.orderNumber}
                    </span>
                    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#594542]">
                      {order.fulfillment === 'delivery' ? 'Free Delivery' : 'Walk-in'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#2b211f]">{order.customerName}</p>
                  {order.deliveryAddress && (
                    <p className="mt-0.5 text-xs text-[#80736d]">{order.deliveryAddress}</p>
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
                    <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                      Collect Payment
                    </button>
                  </form>
                )}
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
                  <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#d9cec1] bg-[#faf7f2] px-3 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#eee7dd]">
                    {order.orderStatus === 'washing'
                      ? order.fulfillment === 'delivery'
                        ? 'Out for Delivery'
                        : 'Mark Ready'
                      : 'Complete'}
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
                {['Order #', 'Customer', 'Service Details', 'Fulfillment', 'Total', 'Payment', 'Quick Action'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentFiveActive.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No active laundry orders right now. Click <strong>+ New Order</strong> to record one.
                  </td>
                </tr>
              )}
              {recentFiveActive.map((order) => (
                <tr key={order.id} className="border-t border-[#f0eae3]">
                  <td className="whitespace-nowrap px-5 py-4 font-bold">{order.orderNumber}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold">{order.customerName}</p>
                    {order.deliveryAddress && <p className="text-xs text-[#80736d]">{order.deliveryAddress}</p>}
                  </td>
                  <td className="px-5 py-4 text-xs text-[#594542]">{order.serviceSummary}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold">
                    {order.fulfillment === 'delivery' ? 'Free Delivery' : 'Walk-in'}
                  </td>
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
                          <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                            Collect Payment
                          </button>
                        </form>
                      )}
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
                        <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#d9cec1] bg-[#faf7f2] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#eee7dd]">
                          {order.orderStatus === 'washing'
                            ? order.fulfillment === 'delivery'
                              ? 'Out for Delivery'
                              : 'Mark Ready'
                            : 'Complete'}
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