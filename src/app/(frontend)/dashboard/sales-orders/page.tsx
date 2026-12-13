import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import { formatServiceSummary } from '@/lib/yellowbell-rates'
import type { EditableOrder } from '../../cashier/_components/EditOrderModal'
import PageHeader from '../_components/PageHeader'
import OwnerNewOrderModal from './OwnerNewOrderModal'
import OwnerOrderActions from './OwnerOrderActions'

export const dynamic = 'force-dynamic'

const STATUS_META: Record<string, { label: string; badge: string }> = {
  washing: { label: 'In Progress', badge: 'bg-[#feefb8] text-[#432f2e]' },
  ready: { label: 'Ready for Pickup', badge: 'bg-[#c4dae8] text-[#2b211f]' },
  delivering: { label: 'Out for Delivery', badge: 'bg-[#e8dff5] text-[#3f2c59]' },
  completed: { label: 'Completed', badge: 'bg-[#eef3e9] text-[#607748]' },
}

export default async function SalesOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>
}) {
  const { status = 'all', q = '' } = await searchParams
  const queryText = q.trim().toLowerCase()

  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    sort: '-createdAt',
    limit: 300,
  })

  const allOrders = res.docs
  const todayIso = new Date().toISOString().split('T')[0]

  const todaysOrders = allOrders.filter((o) => String(o.createdAt || '').startsWith(todayIso))
  const todaysSales = todaysOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
  const inProgressCount = allOrders.filter((o) => o.orderStatus !== 'completed').length
  const avgOrder =
    allOrders.length > 0
      ? Math.round(allOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0) / allOrders.length)
      : 0

  const filteredOrders = allOrders.filter((order) => {
    const matchesStatus =
      status === 'all'
        ? true
        : status === 'in-progress'
          ? order.orderStatus === 'washing'
          : order.orderStatus === status

    const formattedService = formatServiceSummary(String(order.serviceSummary || ''))
    const matchesSearch =
      !queryText ||
      String(order.orderNumber || '').toLowerCase().includes(queryText) ||
      String(order.customerName || '').toLowerCase().includes(queryText) ||
      formattedService.toLowerCase().includes(queryText)

    return matchesStatus && matchesSearch
  })

  const filterTabs = [
    { key: 'all', label: `All orders (${allOrders.length})` },
    {
      key: 'in-progress',
      label: `In progress (${allOrders.filter((o) => o.orderStatus === 'washing').length})`,
    },
    { key: 'ready', label: `Ready (${allOrders.filter((o) => o.orderStatus === 'ready').length})` },
    {
      key: 'delivering',
      label: `Out for delivery (${allOrders.filter((o) => o.orderStatus === 'delivering').length})`,
    },
    { key: 'completed', label: `Completed (${allOrders.filter((o) => o.orderStatus === 'completed').length})` },
  ]

  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <PageHeader
          eyebrow="Operations"
          title="Sales & Orders"
          description="Live laundry orders synced directly with the Cashier counter portal."
        />
        <div className="sm:pt-2">
          <OwnerNewOrderModal />
        </div>
      </div>

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          ['Today’s sales', `₱${todaysSales.toLocaleString()}`, `${todaysOrders.length} orders today`],
          ['Active loads', `${inProgressCount}`, 'in progress, ready, or out for delivery'],
          ['Average order', `₱${avgOrder.toLocaleString()}`, `across ${allOrders.length} total orders`],
        ].map(([label, value, note]) => (
          <article key={label} className="rounded-2xl border border-[#e5dcd2] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#998b84]">{label}</p>
            <p className="mt-4 text-3xl font-bold tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-[#80736d]">{note}</p>
          </article>
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#eee7df] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = status === tab.key
              const href = tab.key === 'all' ? '/dashboard/sales-orders' : `/dashboard/sales-orders?status=${tab.key}`
              return (
                <Link
                  key={tab.key}
                  href={href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition ${
                    active ? 'bg-[#432f2e] text-white' : 'bg-[#f5f0ea] text-[#776a64] hover:bg-[#ebe3d9]'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>

          <form method="GET" action="/dashboard/sales-orders" className="flex gap-2">
            {status !== 'all' && <input type="hidden" name="status" value={status} />}
            <input
              name="q"
              defaultValue={q}
              aria-label="Search orders"
              placeholder="Search order # or customer…"
              className="w-full rounded-xl border border-[#e4dacf] px-4 py-2.5 text-xs outline-none focus:border-[#432f2e] sm:w-60"
            />
          </form>
        </div>

        {/* Mobile / Tablet Stacked Cards (No Horizontal Swipe Needed) */}
        <div className="divide-y divide-[#f0eae3] lg:hidden">
          {filteredOrders.length === 0 && (
            <div className="px-5 py-8 text-center text-xs text-[#998b84]">
              No orders match the current filter.
            </div>
          )}
          {filteredOrders.map((order) => {
            const statusInfo = STATUS_META[String(order.orderStatus)] || {
              label: String(order.orderStatus),
              badge: 'bg-[#eef3e9] text-[#607748]',
            }
            const formattedDate = order.createdAt
              ? new Date(order.createdAt).toLocaleString('en-PH', {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })
              : '—'
            const editableOrder: EditableOrder = {
              id: order.id,
              orderNumber: String(order.orderNumber || ''),
              customerName: String(order.customerName || ''),
              contactNumber: order.contactNumber || '',
              serviceSummary: formatServiceSummary(String(order.serviceSummary || '')),
              weightOrQty: Number(order.weightOrQty || 1),
              fulfillment: (order.fulfillment === 'delivery' ? 'delivery' : 'walk-in') as 'walk-in' | 'delivery',
              deliveryAddress: order.deliveryAddress || '',
              totalAmount: Number(order.totalAmount || 0),
              paymentStatus: (order.paymentStatus === 'unpaid' ? 'unpaid' : 'paid') as 'paid' | 'unpaid',
              paymentMethod: (order.paymentMethod || 'cash') as 'cash' | 'gcash' | 'bank',
              orderStatus: (order.orderStatus || 'washing') as EditableOrder['orderStatus'],
            }

            return (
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
                    <p className="mt-0.5 text-xs text-[#80736d]">{formattedDate}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-[#2b211f]">₱{Number(order.totalAmount).toLocaleString()}</p>
                    <span
                      className={`mt-1 inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                <p className="rounded-xl bg-[#faf7f2] px-3 py-2 text-xs text-[#594542]">
                  {editableOrder.serviceSummary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${statusInfo.badge}`}>
                    {statusInfo.label}
                  </span>
                  <OwnerOrderActions order={editableOrder} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-wider text-[#998b84]">
              <tr>
                {['Order', 'Customer', 'Date', 'Service', 'Fulfillment', 'Payment', 'Amount', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No orders match the current filter.
                  </td>
                </tr>
              )}
              {filteredOrders.map((order) => {
                const statusInfo = STATUS_META[String(order.orderStatus)] || {
                  label: String(order.orderStatus),
                  badge: 'bg-[#eef3e9] text-[#607748]',
                }
                const formattedDate = order.createdAt
                  ? new Date(order.createdAt).toLocaleString('en-PH', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })
                  : '—'
                const editableOrder: EditableOrder = {
                  id: order.id,
                  orderNumber: String(order.orderNumber || ''),
                  customerName: String(order.customerName || ''),
                  contactNumber: order.contactNumber || '',
                  serviceSummary: formatServiceSummary(String(order.serviceSummary || '')),
                  weightOrQty: Number(order.weightOrQty || 1),
                  fulfillment: (order.fulfillment === 'delivery' ? 'delivery' : 'walk-in') as 'walk-in' | 'delivery',
                  deliveryAddress: order.deliveryAddress || '',
                  totalAmount: Number(order.totalAmount || 0),
                  paymentStatus: (order.paymentStatus === 'unpaid' ? 'unpaid' : 'paid') as 'paid' | 'unpaid',
                  paymentMethod: (order.paymentMethod || 'cash') as 'cash' | 'gcash' | 'bank',
                  orderStatus: (order.orderStatus || 'washing') as EditableOrder['orderStatus'],
                }
                return (
                  <tr key={order.id} className="border-t border-[#f0eae3]">
                    <td className="whitespace-nowrap px-4 py-4 font-bold">{order.orderNumber}</td>
                    <td className="px-4 py-4 font-medium">{order.customerName}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-[#80736d]">{formattedDate}</td>
                    <td className="px-4 py-4 text-xs text-[#80736d]">{editableOrder.serviceSummary}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs font-semibold">
                      {order.fulfillment === 'delivery' ? 'Free Delivery' : 'Walk-in'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs font-bold uppercase text-[#594542]">{order.paymentStatus}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-bold">₱{Number(order.totalAmount).toLocaleString()}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${statusInfo.badge}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <OwnerOrderActions order={editableOrder} />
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