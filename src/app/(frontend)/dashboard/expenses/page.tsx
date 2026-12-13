import config from '@payload-config'
import { getPayload } from 'payload'
import { EXPENSE_CATEGORY_LABELS } from '@/collections/Expenses'
import PageHeader from '../_components/PageHeader'
import AddExpenseModal from './AddExpenseModal'
import DeleteExpenseButton from './DeleteExpenseButton'
import EditExpenseModal from './EditExpenseModal'

export const dynamic = 'force-dynamic'

export default async function ExpensesPage() {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'expenses',
    overrideAccess: true,
    sort: '-expenseDate',
    limit: 200,
  })

  const expenses = res.docs
  const now = new Date()
  const currentMonthPrefix = now.toISOString().slice(0, 7)
  const currentMonthLabel = now.toLocaleDateString('en-PH', { month: 'long' })

  const thisMonthExpenses = expenses.filter((e) => String(e.expenseDate || '').startsWith(currentMonthPrefix))
  const activeDataset = thisMonthExpenses.length > 0 ? thisMonthExpenses : expenses
  const totalSpent = activeDataset.reduce((sum, e) => sum + Number(e.amount || 0), 0)

  const categoryOrder = ['payroll', 'electricity', 'utilities', 'supplies', 'fuel', 'maintenance', 'misc']
  const categoryBreakdown = categoryOrder
    .map((key) => {
      const catTotal = activeDataset
        .filter((e) => String(e.category) === key)
        .reduce((sum, e) => sum + Number(e.amount || 0), 0)
      const pct = totalSpent > 0 ? Math.round((catTotal / totalSpent) * 100) : 0
      return { key, label: EXPENSE_CATEGORY_LABELS[key] || key, total: catTotal, pct }
    })
    .filter((item) => item.total > 0 || ['payroll', 'electricity', 'utilities', 'supplies', 'fuel', 'maintenance'].includes(item.key))

  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
    const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const shortMonth = d.toLocaleDateString('en-PH', { month: 'short' })
    const sum = expenses
      .filter((e) => String(e.expenseDate || '').startsWith(prefix))
      .reduce((acc, e) => acc + Number(e.amount || 0), 0)
    return { prefix, shortMonth, sum }
  })
  const maxMonthSpend = Math.max(...months.map((m) => m.sum), 100)

  return (
    <>
      <PageHeader
        eyebrow="Cash outflow"
        title="Expenses"
        description="Understand where your operating budget goes each month."
        action={<AddExpenseModal />}
      />

      <section className="grid gap-5 xl:grid-cols-[1.1fr_1.7fr]">
        <article className="rounded-2xl bg-[#432f2e] p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-white/55">
            {thisMonthExpenses.length > 0 ? `${currentMonthLabel} expenses` : 'Total recorded expenses'}
          </p>
          <p className="mt-5 text-4xl font-bold tracking-tight">₱{totalSpent.toLocaleString()}</p>
          <p className="mt-2 text-xs text-white/55">{activeDataset.length} recorded transactions</p>

          <div className="mt-8 space-y-4">
            {categoryBreakdown.map((item) => (
              <div key={item.key}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span>{item.label}</span>
                  <b>
                    ₱{item.total.toLocaleString()} ({item.pct}%)
                  </b>
                </div>
                <div className="h-2 rounded-full bg-white/15">
                  <div
                    style={{ width: `${Math.min(100, Math.max(item.pct, item.total > 0 ? 4 : 0))}%` }}
                    className="h-2 rounded-full bg-[#feefb8] transition-all"
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold">Monthly spending</h2>
              <p className="mt-1 text-xs text-[#998b84]">Last 6 months operating costs</p>
            </div>
            <span className="rounded-lg bg-[#f4efe9] px-3 py-2 text-xs font-semibold">{now.getFullYear()}</span>
          </div>

          <div className="mt-10 flex h-64 items-end justify-around gap-3 border-b border-[#e8dfd5] px-3 pb-2">
            {months.map((m, index) => {
              const heightPct = m.sum > 0 ? Math.max(12, Math.round((m.sum / maxMonthSpend) * 100)) : 5
              return (
                <div key={m.prefix} className="flex h-full flex-1 flex-col items-center justify-end gap-2 text-center">
                  <span className="text-[11px] font-bold text-[#432f2e]">
                    {m.sum > 0 ? `₱${m.sum.toLocaleString()}` : '₱0'}
                  </span>
                  <div
                    title={`${m.shortMonth}: ₱${m.sum.toLocaleString()}`}
                    style={{ height: `${heightPct}%` }}
                    className={`mx-auto w-full max-w-14 rounded-t-lg transition-all ${
                      index === 5 ? 'bg-[#432f2e]' : m.sum > 0 ? 'bg-[#c4dae8]' : 'bg-[#efe8df]'
                    }`}
                  />
                  <span className="text-[10px] font-semibold text-[#998b84]">{m.shortMonth}</span>
                </div>
              )
            })}
          </div>
        </article>
      </section>

      <section className="mt-5 rounded-2xl border border-[#e5dcd2] bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold">Recent expenses</h2>
            <p className="mt-1 text-xs text-[#998b84]">Latest recorded shop costs from Owner &amp; Cashier (Owner can edit or delete)</p>
          </div>
        </div>

        {expenses.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#998b84]">
            No expenses recorded yet. Click <strong>+ Add expense</strong> above to record one.
          </p>
        ) : (
          <div>
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-col justify-between gap-3 border-t border-[#eee7df] py-4 sm:grid sm:grid-cols-[1.5fr_1.1fr_0.9fr_auto_auto] sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-[#2b211f]">{exp.title}</p>
                  <p className="mt-0.5 text-xs text-[#998b84]">
                    {EXPENSE_CATEGORY_LABELS[String(exp.category)] || String(exp.category)} · {exp.expenseDate}
                    {exp.recordedBy ? ` · by ${exp.recordedBy}` : ''}
                  </p>
                </div>
                <span className="hidden text-xs font-medium text-[#80736d] sm:block">
                  {EXPENSE_CATEGORY_LABELS[String(exp.category)] || String(exp.category)}
                </span>
                <span className="hidden text-xs text-[#80736d] sm:block">{exp.expenseDate}</span>

                <div className="flex items-center justify-between gap-3 sm:contents">
                  <b className="whitespace-nowrap text-sm text-[#2b211f]">₱{Number(exp.amount).toLocaleString()}</b>
                  <div className="flex items-center gap-2">
                    <EditExpenseModal
                      expense={{
                        id: exp.id,
                        title: String(exp.title),
                        category: String(exp.category),
                        amount: Number(exp.amount || 0),
                        expenseDate: String(exp.expenseDate || ''),
                      }}
                    />
                    <DeleteExpenseButton id={exp.id} title={String(exp.title)} amount={Number(exp.amount || 0)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}