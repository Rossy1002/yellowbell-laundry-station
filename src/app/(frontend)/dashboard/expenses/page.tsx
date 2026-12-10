import PageHeader from '../_components/PageHeader'

const expenses = [
  ['Meralco', 'Utilities', 'Jun 23', '₱18,420'],
  ['Laundry detergent supply', 'Supplies', 'Jun 21', '₱12,850'],
  ['Staff payroll', 'Payroll', 'Jun 20', '₱38,000'],
  ['Delivery fuel', 'Transport', 'Jun 18', '₱4,680'],
  ['Machine maintenance', 'Maintenance', 'Jun 16', '₱7,900'],
]

export default function ExpensesPage() {
  return (
    <>
      <PageHeader eyebrow="Cash outflow" title="Expenses" description="Understand where your operating budget goes each month." action={<button className="rounded-xl bg-[#432f2e] px-4 py-3 text-xs font-bold text-white">+ Add expense</button>} />
      <section className="grid gap-5 xl:grid-cols-[1.1fr_1.7fr]">
        <article className="rounded-2xl bg-[#432f2e] p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-white/55">June expenses</p><p className="mt-5 text-4xl font-bold tracking-tight">₱94,740</p><p className="mt-2 text-xs text-white/55">42 recorded transactions</p>
          <div className="mt-10 space-y-5">{[['Payroll','40%','w-[40%]'],['Utilities','24%','w-[24%]'],['Supplies','20%','w-[20%]'],['Other','16%','w-[16%]']].map(([label,value,width]) => <div key={label}><div className="mb-2 flex justify-between text-xs"><span>{label}</span><b>{value}</b></div><div className="h-2 rounded-full bg-white/15"><div className={`h-2 rounded-full bg-[#feefb8] ${width}`} /></div></div>)}</div>
        </article>
        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6">
          <div className="flex items-center justify-between"><div><h2 className="text-sm font-bold">Monthly spending</h2><p className="mt-1 text-xs text-[#998b84]">January through June</p></div><span className="rounded-lg bg-[#f4efe9] px-3 py-2 text-xs font-semibold">2026</span></div>
          <div className="mt-10 flex h-64 items-end justify-around gap-3 border-b border-[#e8dfd5] px-3">{[['Jan','h-[45%]'],['Feb','h-[62%]'],['Mar','h-[55%]'],['Apr','h-[78%]'],['May','h-[69%]'],['Jun','h-[88%]']].map(([month,height], index) => <div key={month} className="flex h-full flex-1 flex-col justify-end gap-3 text-center"><div className={`mx-auto w-full max-w-14 rounded-t-lg ${index === 5 ? 'bg-[#432f2e]' : 'bg-[#c4dae8]'} ${height}`} /><span className="text-[10px] font-semibold text-[#998b84]">{month}</span></div>)}</div>
        </article>
      </section>
      <section className="mt-5 rounded-2xl border border-[#e5dcd2] bg-white p-6">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-bold">Recent expenses</h2><p className="mt-1 text-xs text-[#998b84]">Latest recorded shop costs</p></div><button className="text-xs font-bold">Export CSV</button></div>
        <div>{expenses.map(([vendor,category,date,amount]) => <div key={vendor} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-[#eee7df] py-4 sm:grid-cols-[1.5fr_1fr_1fr_auto]"><div><p className="text-sm font-semibold">{vendor}</p><p className="text-xs text-[#998b84] sm:hidden">{category} · {date}</p></div><span className="hidden text-xs text-[#80736d] sm:block">{category}</span><span className="hidden text-xs text-[#80736d] sm:block">{date}</span><b className="text-sm">{amount}</b></div>)}</div>
      </section>
    </>
  )
}
