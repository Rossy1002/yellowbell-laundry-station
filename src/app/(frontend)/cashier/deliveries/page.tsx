import config from '@payload-config'
import { getPayload } from 'payload'
import { formatServiceSummary } from '@/lib/yellowbell-rates'
import PageHeader from '../../dashboard/_components/PageHeader'
import { updateOrderStatusAction } from '../actions'

export const dynamic = 'force-dynamic'

const STAGE_META: Record<string, { label: string; badge: string }> = {
  washing: { label: 'In Progress', badge: 'bg-[#feefb8] text-[#432f2e]' },
  ready: { label: 'Ready for Pickup', badge: 'bg-[#c4dae8] text-[#2b211f]' },
  delivering: { label: 'Out for Delivery', badge: 'bg-[#e8dff5] text-[#3f2c59]' },
}

export default async function CashierDeliveriesPage() {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    where: {
      and: [{ fulfillment: { equals: 'delivery' } }, { orderStatus: { not_equals: 'completed' } }],
    },
    sort: '-createdAt',
    limit: 100,
  })

  const deliveryOrders = res.docs
  const inProgressCount = deliveryOrders.filter((o) => o.orderStatus === 'washing').length
  const outCount = deliveryOrders.filter((o) => o.orderStatus === 'delivering').length

  return (
    <>
      <PageHeader
        eyebrow="Delivery Dispatch"
        title="For Delivery."
        description="Track free pickup & delivery orders, dispatch riders, and confirm customer drop-off."
      />

      <section className="mb-6 grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-[#432f2e]/10 bg-[#432f2e] p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-70">Total Active Deliveries</p>
          <p className="mt-4 text-3xl font-bold">{deliveryOrders.length}</p>
        </article>
        <article className="rounded-2xl border border-[#432f2e]/10 bg-[#feefb8] p-5 text-[#2b211f]">
          <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-70">In Progress</p>
          <p className="mt-4 text-3xl font-bold">{inProgressCount}</p>
        </article>
        <article className="rounded-2xl border border-[#432f2e]/10 bg-[#c4dae8] p-5 text-[#2b211f]">
          <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-70">Out for Delivery</p>
          <p className="mt-4 text-3xl font-bold">{outCount}</p>
        </article>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="border-b border-[#eee7df] px-5 py-5 sm:px-6">
          <h2 className="text-sm font-bold">Delivery Queue ({deliveryOrders.length})</h2>
          <p className="mt-1 text-xs text-[#998b84]">Dispatch loads out for delivery and mark completed once delivered</p>
        </div>

        {/* Mobile / Tablet Stacked Cards (No Horizontal Swipe Needed) */}
        <div className="divide-y divide-[#f0eae3] lg:hidden">
          {deliveryOrders.length === 0 && (
            <div className="px-5 py-8 text-center text-xs text-[#998b84]">
              No active delivery orders at the moment.
            </div>
          )}
          {deliveryOrders.map((order) => {
            const stageInfo = STAGE_META[String(order.orderStatus)] || {
              label: String(order.orderStatus),
              badge: 'bg-[#f5f0ea] text-[#432f2e]',
            }
            return (
              <div key={order.id} className="space-y-3 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#80736d]">
                      {order.orderNumber}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-[#2b211f]">{order.customerName}</p>
                    <p className="mt-0.5 text-xs text-[#746863]">
                      {order.deliveryAddress || 'No address provided'}
                    </p>
                    {order.contactNumber && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#998b84]">{order.contactNumber}</p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-[#2b211f]">₱{Number(order.totalAmount).toLocaleString()}</p>
                    <span
                      className={`mt-1 inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                      }`}
                    >
                      {order.paymentStatus === 'paid' ? 'Paid' : 'COD / Unpaid'}
                    </span>
                  </div>
                </div>

                <p className="rounded-xl bg-[#faf7f2] px-3 py-2 text-xs text-[#594542]">
                  {formatServiceSummary(String(order.serviceSummary))}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${stageInfo.badge}`}>
                    {stageInfo.label}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {order.paymentStatus === 'unpaid' && (
                      <form action={updateOrderStatusAction}>
                        <input type="hidden" name="id" value={String(order.id)} />
                        <input type="hidden" name="markPaid" value="true" />
                        <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#432f2e] px-3 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#faf7f2]">
                          Collect COD
                        </button>
                      </form>
                    )}
                    {order.orderStatus !== 'delivering' ? (
                      <form action={updateOrderStatusAction}>
                        <input type="hidden" name="id" value={String(order.id)} />
                        <input type="hidden" name="orderStatus" value="delivering" />
                        <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                          Out for Delivery
                        </button>
                      </form>
                    ) : (
                      <form action={updateOrderStatusAction}>
                        <input type="hidden" name="id" value={String(order.id)} />
                        <input type="hidden" name="orderStatus" value="completed" />
                        <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                          Mark Delivered
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Order #', 'Customer & Address', 'Service Details', 'Total', 'Payment', 'Stage', 'Dispatch Action'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deliveryOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-[#998b84]">
                    No active delivery orders at the moment.
                  </td>
                </tr>
              )}
              {deliveryOrders.map((order) => {
                const stageInfo = STAGE_META[String(order.orderStatus)] || {
                  label: String(order.orderStatus),
                  badge: 'bg-[#f5f0ea] text-[#432f2e]',
                }
                return (
                  <tr key={order.id} className="border-t border-[#f0eae3]">
                    <td className="whitespace-nowrap px-5 py-4 font-bold">{order.orderNumber}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{order.customerName}</p>
                      <p className="text-xs text-[#746863]">{order.deliveryAddress || 'No address provided'}</p>
                      {order.contactNumber && <p className="text-[11px] text-[#998b84]">{order.contactNumber}</p>}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#594542]">{formatServiceSummary(String(order.serviceSummary))}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-bold">₱{Number(order.totalAmount).toLocaleString()}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                          order.paymentStatus === 'paid' ? 'bg-[#eff4e8] text-[#58713e]' : 'bg-[#feefb8] text-[#432f2e]'
                        }`}
                      >
                        {order.paymentStatus === 'paid' ? 'Paid' : 'COD / Unpaid'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${stageInfo.badge}`}>
                        {stageInfo.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {order.paymentStatus === 'unpaid' && (
                          <form action={updateOrderStatusAction}>
                            <input type="hidden" name="id" value={String(order.id)} />
                            <input type="hidden" name="markPaid" value="true" />
                            <button className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#faf7f2]">
                              Collect COD
                            </button>
                          </form>
                        )}
                        {order.orderStatus !== 'delivering' ? (
                          <form action={updateOrderStatusAction}>
                            <input type="hidden" name="id" value={String(order.id)} />
                            <input type="hidden" name="orderStatus" value="delivering" />
                            <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                              Out for Delivery
                            </button>
                          </form>
                        ) : (
                          <form action={updateOrderStatusAction}>
                            <input type="hidden" name="id" value={String(order.id)} />
                            <input type="hidden" name="orderStatus" value="completed" />
                            <button className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#432f2e] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#2b211f]">
                              Mark Delivered
                            </button>
                          </form>
                        )}
                      </div>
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