import config from '@payload-config'
import { getPayload } from 'payload'
import { CASHIER_EXPENSE_CATEGORIES, EXPENSE_CATEGORY_LABELS } from '@/collections/Expenses'
import PageHeader from '../../dashboard/_components/PageHeader'
import { createCashierExpenseAction } from '../actions'

export const dynamic = 'force-dynamic'

export default async function CashierExpensesPage() {
  const payload = await getPayload({ config })
  const { docs: expenses } = await payload.find({
    collection: 'expenses',
    overrideAccess: true,
    sort: '-createdAt',
    limit: 30,
  })

  // Cashier sees daily shop expenses (excluding confidential Owner payroll entries)
  const visibleExpenses = expenses.filter((exp) => String(exp.category) !== 'payroll')

  return (
    <>
      <PageHeader
        eyebrow="Counter Petty Cash"
        title="Daily Shop Expenses."
        description="Log daily operational expenses (supplies, electricity bill, fuel, maintenance). Saved records sync directly to the Shop Owner."
      />

      <form
        action={createCashierExpenseAction}
        className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-4">
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">
              Expense Item *
            </span>
            <input
              name="title"
              required
              placeholder="e.g. Liquid Detergent & Fabcon Refill"
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">
              Category
            </span>
            <select
              name="category"
              defaultValue="supplies"
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3 py-2.5 text-sm font-semibold outline-none focus:border-[#432f2e]"
            >
              {CASHIER_EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6f625b]">
              Amount (₱) *
            </span>
            <input
              name="amount"
              type="number"
              step="0.01"
              min="1"
              required
              placeholder="0.00"
              className="w-full rounded-xl border border-[#d9cec1] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#432f2e]"
            />
          </label>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center whitespace-nowrap rounded-xl bg-[#432f2e] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2b211f]"
          >
            Record Petty Cash Expense →
          </button>
        </div>
      </form>

      <section className="mt-6 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="border-b border-[#eee7df] px-5 py-4">
          <h2 className="text-sm font-bold">Recent Logged Expenses</h2>
          <p className="mt-0.5 text-xs text-[#998b84]">All recorded daily shop costs</p>
        </div>

        {/* Mobile / Tablet Stacked Cards (No Horizontal Swipe Needed) */}
        <div className="divide-y divide-[#f0eae3] lg:hidden">
          {visibleExpenses.length === 0 && (
            <div className="px-5 py-8 text-center text-xs text-[#998b84]">
              No expenses recorded yet.
            </div>
          )}
          {visibleExpenses.map((exp) => (
            <div key={exp.id} className="space-y-2 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#2b211f]">{exp.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#594542]">
                      {EXPENSE_CATEGORY_LABELS[String(exp.category)] || String(exp.category)}
                    </span>
                    <span className="text-xs text-[#80736d]">{exp.expenseDate}</span>
                  </div>
                </div>
                <p className="whitespace-nowrap text-sm font-bold text-[#2b211f]">
                  ₱{Number(exp.amount).toLocaleString()}
                </p>
              </div>
              {exp.recordedBy && (
                <p className="text-[11px] text-[#80736d]">
                  Logged by <span className="font-semibold text-[#594542]">{exp.recordedBy}</span>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]">
              <tr>
                {['Date', 'Item', 'Category', 'Amount', 'Logged By'].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleExpenses.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#998b84]">
                    No expenses recorded yet.
                  </td>
                </tr>
              )}
              {visibleExpenses.map((exp) => (
                <tr key={exp.id} className="border-t border-[#f0eae3]">
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#756861]">{exp.expenseDate}</td>
                  <td className="px-5 py-3.5 font-semibold">{exp.title}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#594542]">
                    {EXPENSE_CATEGORY_LABELS[String(exp.category)] || String(exp.category)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-bold">₱{Number(exp.amount).toLocaleString()}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-[#756861]">{exp.recordedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}