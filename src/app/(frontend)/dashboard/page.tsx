import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import { formatServiceSummary } from '@/lib/yellowbell-rates'
import PageHeader from './_components/PageHeader'

export const dynamic = 'force-dynamic'

const STATUS_META: Record<string, { label: string; badge: string }> = {
  washing: { label: 'In Progress', badge: 'bg-[#feefb8] text-[#432f2e]' },
  ready: { label: 'Ready for Pickup', badge: 'bg-[#c4dae8] text-[#2b211f]' },
  delivering: { label: 'Out for Delivery', badge: 'bg-[#e8dff5] text-[#3f2c59]' },
  completed: { label: 'Completed', badge: 'bg-[#eff4e8] text-[#58713e]' },
}

export default async function DashboardPage() {
  const payload = await getPayload({ config })
  const [ordersRes, expensesRes] = await Promise.all([
    payload.find({
      collection: 'orders',
      overrideAccess: true,
      sort: '-createdAt',
      limit: 500,
    }),
    payload.find({
      collection: 'expenses',
      overrideAccess: true,
      sort: '-expenseDate',
      limit: 500,
    }),
  ])

  const orders = ordersRes.docs
  const expenses = expensesRes.docs

  const collectedRevenue = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const unpaidOrders = orders.filter((o) => o.paymentStatus === 'unpaid')
  const accountsReceivable = unpaidOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0)
  const netIncome = collectedRevenue - totalExpenses
  const profitMargin = collectedRevenue > 0 ? ((netIncome / collectedRevenue) * 100).toFixed(1) : '0.0'

  const cards = [
    {
      label: 'Collected Revenue',
      value: `₱${collectedRevenue.toLocaleString()}`,
      change: `${orders.filter((o) => o.paymentStatus === 'paid').length} paid`,
      tone: 'bg-[#432f2e] text-white',
      note: 'collected orders',
    },
    {
      label: 'Accounts Receivable',
      value: `₱${accountsReceivable.toLocaleString()}`,
      change: `${unpaidOrders.length} open`,
      tone: 'bg-[#c4dae8] text-[#2b211f]',
      note: 'unpaid balances',
    },
    {
      label: 'Total Expenses',
      value: `₱${totalExpenses.toLocaleString()}`,
      change: `${expenses.length} entries`,
      tone: 'bg-white text-[#2b211f]',
      note: 'shop operating costs',
    },
    {
      label: 'Net Income',
      value: `${netIncome < 0 ? '-' : ''}₱${Math.abs(netIncome).toLocaleString()}`,
      change: `${profitMargin}% margin`,
      tone: 'bg-[#feefb8] text-[#2b211f]',
      note: 'collected less expenses',
    },
  ]

  // Last 7 months collected revenue chart
  const now = new Date()
  const months = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (6 - i), 1)
    const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-PH', { month: 'short' })
    const rev = orders
      .filter((o) => o.paymentStatus === 'paid' && String(o.createdAt || '').startsWith(prefix))
      .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
    return { prefix, label, rev }
  })

  const maxRev = Math.max(...months.map((m) => m.rev), 500)
  const points = months.map((m, idx) => {
    const x = 45 + idx * 105
    const y = Math.round(240 - (m.rev / maxRev) * 190)
    return { x, y, label: m.label, rev: m.rev }
  })
  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ')
  const areaPath = `${linePath} L${points[points.length - 1].x} 250 L${points[0].x} 250 Z`
  const rangeLabel = `${months[0].label} — ${months[months.length - 1].label}`

  // Order mix by serviceCategory
  const totalOrdersCount = orders.length
  const mixCategories = [
    { key: 'full-regular', label: 'Full Service', color: '#432f2e', dotClass: 'bg-[#432f2e]' },
    { key: 'full-heavy', label: 'Heavy Load', color: '#c4dae8', dotClass: 'bg-[#c4dae8]' },
    { key: 'self-service', label: 'Self Service', color: '#feefb8', dotClass: 'bg-[#feefb8]' },
    { key: 'comforter', label: 'Comforter', color: '#e9ded4', dotClass: 'bg-[#e9ded4]' },
  ]

  const mixStats = mixCategories.map((cat) => {
    const count = orders.filter((o) => o.serviceCategory === cat.key).length
    const pct = totalOrdersCount > 0 ? Math.round((count / totalOrdersCount) * 100) : 0
    return { ...cat, count, pct }
  })

  let cumulativePct = 0
  const gradientStops =
    totalOrdersCount > 0
      ? mixStats
          .map((item) => {
            const start = cumulativePct
            cumulativePct += item.pct
            return `${item.color} ${start}% ${cumulativePct}%`
          })
          .join(', ')
      : '#e9ded4 0% 100%'

  const recentOrders = orders.slice(0, 6)
  const todayFormatted = now.toLocaleDateString('en-PH', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      <PageHeader
        eyebrow={todayFormatted}
        title="Good morning, Yellowbell."
        description="Live shop revenue, expenses, and laundry queue synced with the front counter."
        action={
          <Link
            href="/dashboard/financial-report"
            className="rounded-xl bg-[#432f2e] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5"
          >
            View Financial Report
          </Link>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.label}
            className={`min-h-44 rounded-2xl border border-[#432f2e]/10 p-5 shadow-[0_8px_30px_rgba(67,47,46,.06)] ${card.tone}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-65">{card.label}</p>
              <span className="grid size-8 place-items-center rounded-full bg-current/5 text-sm">↗</span>
            </div>
            <p className="mt-8 text-3xl font-bold tracking-[-0.05em]">{card.value}</p>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-white/45 px-2 py-1 font-bold">{card.change}</span>
              <span className="opacity-60">{card.note}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-bold">Revenue overview</p>
              <p className="mt-1 text-xs text-[#998b84]">Collected revenue over the last 7 months</p>
            </div>
            <span className="rounded-lg bg-[#f4efe9] px-3 py-2 text-xs font-semibold text-[#756861]">{rangeLabel}</span>
          </div>
          <div className="mt-8 h-72 w-full">
            <svg viewBox="0 0 700 265" className="h-full w-full" role="img" aria-label="Collected revenue chart">
              {[40, 92, 145, 198, 250].map((y) => (
                <line key={y} x1="40" y1={y} x2="680" y2={y} stroke="#eee8e1" strokeWidth="1" />
              ))}
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#c4dae8" stopOpacity=".75" />
                  <stop offset="1" stopColor="#c4dae8" stopOpacity=".05" />
                </linearGradient>
              </defs>
              <path d={areaPath} fill="url(#chartFill)" />
              <path d={linePath} fill="none" stroke="#432f2e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              {points.map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#432f2e" />
                  {pt.rev > 0 && (
                    <text x={pt.x} y={Math.max(18, pt.y - 12)} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#432f2e">
                      ₱{pt.rev.toLocaleString()}
                    </text>
                  )}
                  <text x={pt.x} y="262" textAnchor="middle" fontSize="11" fill="#998b84">
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </article>

        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6">
          <p className="text-sm font-bold">Order mix</p>
          <p className="mt-1 text-xs text-[#998b84]">Breakdown by laundry service category</p>
          <div
            style={{ background: `conic-gradient(${gradientStops})` }}
            className="mx-auto mt-8 grid size-44 place-items-center rounded-full"
          >
            <div className="grid size-28 place-items-center rounded-full bg-white text-center">
              <div>
                <b className="block text-2xl tracking-tight">{totalOrdersCount}</b>
                <span className="text-[10px] uppercase tracking-wider text-[#998b84]">Orders</span>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-xs">
            {mixStats.map((item) => (
              <div key={item.key} className="flex items-center gap-2">
                <span className={`size-2.5 shrink-0 rounded-full ${item.dotClass}`} />
                <span className="truncate text-[#756861]">{item.label}</span>
                <b className="ml-auto">{item.pct}%</b>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-5 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="flex items-center justify-between border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-sm font-bold">Recent orders</h2>
            <p className="mt-1 text-xs text-[#998b84]">Latest orders encoded at the counter</p>
          </div>
          <Link href="/dashboard/sales-orders" className="text-xs font-bold text-[#432f2e] hover:underline">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Order', 'Customer', 'Service', 'Payment', 'Amount', 'Status'].map((head) => (
                  <th key={head} className="whitespace-nowrap px-6 py-3 font-bold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No orders recorded yet. Orders encoded by the Cashier will appear here automatically.
                  </td>
                </tr>
              )}
              {recentOrders.map((order) => {
                const statusInfo = STATUS_META[String(order.orderStatus)] || {
                  label: String(order.orderStatus),
                  badge: 'bg-[#f4efe9] text-[#594542]',
                }
                return (
                  <tr key={order.id} className="border-t border-[#f0eae3]">
                    <td className="whitespace-nowrap px-6 py-4 font-bold">{order.orderNumber}</td>
                    <td className="px-6 py-4 font-medium">{order.customerName}</td>
                    <td className="px-6 py-4 text-xs text-[#756861]">{formatServiceSummary(String(order.serviceSummary))}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs font-semibold uppercase text-[#756861]">{order.paymentStatus}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-semibold">₱{Number(order.totalAmount).toLocaleString()}</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${statusInfo.badge}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}