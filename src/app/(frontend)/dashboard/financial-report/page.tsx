import PageHeader from '../_components/PageHeader'

export default function FinancialReportPage() {
  return (
    <>
      <PageHeader eyebrow="June 2026" title="Financial Report" description="A clear view of profitability, cash flow, and monthly performance." action={<button className="rounded-xl border border-[#d9cec3] bg-white px-4 py-3 text-xs font-bold">Export PDF</button>} />
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-[#998b84]">Profit & loss</p><h2 className="mt-2 text-2xl font-bold">June 1—30, 2026</h2></div><span className="rounded-xl bg-[#feefb8] px-3 py-2 text-xs font-bold text-[#432f2e]">Healthy</span></div>
          <div className="mt-8 space-y-1 text-sm">
            {[['Service revenue','₱231,620'],['Delivery fees','₱11,300'],['Other income','₱6,000']].map(([label,value]) => <div key={label} className="flex justify-between border-b border-[#f0eae4] py-3"><span className="text-[#746863]">{label}</span><b>{value}</b></div>)}
            <div className="flex justify-between py-4 text-base"><b>Gross revenue</b><b>₱248,920</b></div>
            {[['Cost of supplies','(₱18,950)'],['Payroll','(₱38,000)'],['Utilities','(₱22,780)'],['Operations & other','(₱15,010)']].map(([label,value]) => <div key={label} className="flex justify-between border-b border-[#f0eae4] py-3"><span className="text-[#746863]">{label}</span><b>{value}</b></div>)}
            <div className="mt-4 flex justify-between rounded-xl bg-[#432f2e] px-4 py-4 text-base text-white"><b>Net profit</b><b>₱117,700</b></div>
          </div>
        </article>
        <div className="space-y-5">
          <article className="rounded-2xl bg-[#c4dae8] p-6"><p className="text-xs font-bold uppercase tracking-wider text-[#432f2e]/60">Net margin</p><p className="mt-4 text-5xl font-bold tracking-tight">47.3%</p><p className="mt-2 text-xs text-[#432f2e]/65">Up 5.8 percentage points</p></article>
          <article className="rounded-2xl border border-[#e5dcd2] bg-white p-6"><h2 className="text-sm font-bold">Quarterly comparison</h2><div className="mt-6 space-y-5">{[['Revenue','₱684,230','+14.2%'],['Expenses','₱286,410','+5.1%'],['Net profit','₱397,820','+22.0%']].map(([label,value,change]) => <div key={label} className="flex items-end justify-between border-b border-[#eee7df] pb-4"><div><p className="text-xs text-[#998b84]">{label}</p><b className="mt-1 block text-lg">{value}</b></div><span className="rounded-full bg-[#edf4e8] px-2 py-1 text-xs font-bold text-[#5e7645]">{change}</span></div>)}</div></article>
        </div>
      </section>
    </>
  )
}
