import config from '@payload-config'
import { getPayload } from 'payload'
import PageHeader from '../_components/PageHeader'
import ExportReportButtons from './ExportReportButtons'

export const dynamic = 'force-dynamic'

export default async function FinancialReportPage() {
  const payload = await getPayload({ config })
  const [ordersRes, expensesRes] = await Promise.all([
    payload.find({
      collection: 'orders',
      overrideAccess: true,
      limit: 500,
    }),
    payload.find({
      collection: 'expenses',
      overrideAccess: true,
      limit: 500,
    }),
  ])

  const orders = ordersRes.docs
  const expenses = expensesRes.docs

  const now = new Date()
  const monthYearLabel = now.toLocaleDateString('en-PH', { month: 'long', year: 'numeric' })
  const currentMonthPrefix = now.toISOString().slice(0, 7)

  const monthOrders = orders.filter((o) => String(o.createdAt || '').startsWith(currentMonthPrefix))
  const monthExpenses = expenses.filter((e) => String(e.expenseDate || '').startsWith(currentMonthPrefix))

  // Use current month if records exist, otherwise show all recorded entries
  const scopedOrders = monthOrders.length > 0 ? monthOrders : orders
  const scopedExpenses = monthExpenses.length > 0 ? monthExpenses : expenses

  const walkInRevenue = scopedOrders
    .filter((o) => o.paymentStatus === 'paid' && o.fulfillment !== 'delivery')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const deliveryOrdersRevenue = scopedOrders
    .filter((o) => o.paymentStatus === 'paid' && o.fulfillment === 'delivery')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const unpaidReceivables = scopedOrders
    .filter((o) => o.paymentStatus === 'unpaid')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)

  const grossCollectedRevenue = walkInRevenue + deliveryOrdersRevenue

  const sumExpenseByCategory = (keys: string[]) =>
    scopedExpenses
      .filter((e) => keys.includes(String(e.category)))
      .reduce((sum, e) => sum + Number(e.amount || 0), 0)

  const suppliesCost = sumExpenseByCategory(['supplies'])
  const payrollCost = sumExpenseByCategory(['payroll'])
  const electricityCost = sumExpenseByCategory(['electricity'])
  const waterLpgCost = sumExpenseByCategory(['utilities'])
  const fuelCost = sumExpenseByCategory(['fuel'])
  const maintenanceMiscCost = sumExpenseByCategory(['maintenance', 'misc', 'rent'])

  const totalOperatingExpenses =
    suppliesCost + payrollCost + electricityCost + waterLpgCost + fuelCost + maintenanceMiscCost

  const netIncome = grossCollectedRevenue - totalOperatingExpenses
  const netMargin = grossCollectedRevenue > 0 ? ((netIncome / grossCollectedRevenue) * 100).toFixed(1) : '0.0'

  // All-time totals for comparison card
  const allTimeRevenue = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
  const allTimeExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0)
  const allTimeNet = allTimeRevenue - allTimeExpenses

  const expenseLines = [
    ['Laundry Detergent Supply', suppliesCost],
    ['Staff Payroll', payrollCost],
    ['Electricity Bill', electricityCost],
    ['Water & LPG', waterLpgCost],
    ['Delivery Fuel', fuelCost],
    ['Machine Maintenance & Petty Cash', maintenanceMiscCost],
  ] as const

  const exportPayload = {
    periodLabel: monthYearLabel,
    statusLabel: netIncome >= 0 ? 'Profitable' : 'Deficit',
    walkInRevenue,
    deliveryOrdersRevenue,
    unpaidReceivables,
    grossCollectedRevenue,
    expenseLines: expenseLines.map(([label, amount]) => ({ label, amount })),
    netIncome,
  }

  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <PageHeader
          eyebrow={monthYearLabel}
          title="Financial Report"
          description="Live profitability, cash flow, and operating expense statement from recorded shop transactions."
        />
        <div className="sm:pt-2">
          <ExportReportButtons data={exportPayload} />
        </div>
      </div>

      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#998b84]">Profit &amp; loss</p>
              <h2 className="mt-2 text-2xl font-bold">{monthYearLabel}</h2>
            </div>
            <span
              className={`rounded-xl px-3 py-2 text-xs font-bold ${
                netIncome >= 0 ? 'bg-[#feefb8] text-[#432f2e]' : 'bg-red-100 text-red-800'
              }`}
            >
              {netIncome >= 0 ? 'Profitable' : 'Deficit'}
            </span>
          </div>

          <div className="mt-8 space-y-1 text-sm">
            <div className="flex justify-between border-b border-[#f0eae4] py-3">
              <span className="text-[#746863]">Walk-in laundry revenue</span>
              <b>₱{walkInRevenue.toLocaleString()}</b>
            </div>
            <div className="flex justify-between border-b border-[#f0eae4] py-3">
              <span className="text-[#746863]">Pickup &amp; delivery laundry revenue</span>
              <b>₱{deliveryOrdersRevenue.toLocaleString()}</b>
            </div>
            <div className="flex justify-between border-b border-[#f0eae4] py-3">
              <span className="text-[#746863]">Unpaid receivables</span>
              <span className="font-semibold text-[#80736d]">₱{unpaidReceivables.toLocaleString()}</span>
            </div>

            <div className="flex justify-between py-4 text-base">
              <b>Gross collected revenue</b>
              <b>₱{grossCollectedRevenue.toLocaleString()}</b>
            </div>

            {expenseLines.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-[#f0eae4] py-3">
                <span className="text-[#746863]">{label}</span>
                <b>(₱{value.toLocaleString()})</b>
              </div>
            ))}

            <div className="mt-4 flex justify-between rounded-xl bg-[#432f2e] px-4 py-4 text-base text-white">
              <b>Net income</b>
              <b>
                {netIncome < 0 ? '-' : ''}₱{Math.abs(netIncome).toLocaleString()}
              </b>
            </div>
          </div>
        </article>

        <div className="space-y-5">
          <article className="rounded-2xl bg-[#c4dae8] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#432f2e]/60">Net margin</p>
            <p className="mt-4 text-5xl font-bold tracking-tight">{netMargin}%</p>
            <p className="mt-2 text-xs text-[#432f2e]/65">Based on collected revenue less operating costs</p>
          </article>

          <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6">
            <h2 className="text-sm font-bold">Cumulative Shop Totals</h2>
            <p className="mt-1 text-xs text-[#998b84]">All recorded transactions</p>
            <div className="mt-6 space-y-5">
              {[
                ['Total Collected Revenue', `₱${allTimeRevenue.toLocaleString()}`, `${orders.filter((o) => o.paymentStatus === 'paid').length} paid orders`],
                ['Total Recorded Expenses', `₱${allTimeExpenses.toLocaleString()}`, `${expenses.length} entries`],
                ['Cumulative Net Income', `${allTimeNet < 0 ? '-' : ''}₱${Math.abs(allTimeNet).toLocaleString()}`, 'Live balance'],
              ].map(([label, value, tag]) => (
                <div key={label} className="flex items-end justify-between border-b border-[#eee7df] pb-4 last:border-none last:pb-0">
                  <div>
                    <p className="text-xs text-[#998b84]">{label}</p>
                    <b className="mt-1 block text-lg">{value}</b>
                  </div>
                  <span className="rounded-full bg-[#edf4e8] px-2.5 py-1 text-xs font-bold text-[#5e7645]">{tag}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  )
}