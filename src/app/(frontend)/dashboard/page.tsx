import PageHeader from './_components/PageHeader'

const cards = [
  { label: 'Collected Revenue', value: '₱248,920', change: '+12.8%', tone: 'bg-[#432f2e] text-white', note: 'vs. last month' },
  { label: 'Accounts Receivable', value: '₱36,480', change: '8 open', tone: 'bg-[#c4dae8] text-[#2b211f]', note: 'in outstanding invoices' },
  { label: 'Total Expenses', value: '₱94,740', change: '+4.2%', tone: 'bg-white text-[#2b211f]', note: 'vs. last month' },
  { label: 'Net Profit', value: '₱117,700', change: '+18.4%', tone: 'bg-[#feefb8] text-[#2b211f]', note: '47.3% margin' },
]

const orders = [
  ['YB-1098', 'Maria Santos', 'Wash & Fold', '₱1,240', 'Ready'],
  ['YB-1097', 'Paolo Reyes', 'Dry Cleaning', '₱860', 'In progress'],
  ['YB-1096', 'Anne Cruz', 'Pickup & Delivery', '₱1,780', 'For pickup'],
  ['YB-1095', 'J. Villanueva', 'Wash & Fold', '₱940', 'Completed'],
  ['YB-1094', 'Lara Lim', 'Self Service', '₱360', 'Completed'],
]

export default function DashboardPage() {
  return (
    <>
      <PageHeader eyebrow="Monday, June 24" title="Good morning, Yellowbell." description="Here’s how your laundry shop is performing this month." action={<button className="rounded-xl bg-[#432f2e] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5">Download summary</button>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className={`min-h-44 rounded-2xl border border-[#432f2e]/10 p-5 shadow-[0_8px_30px_rgba(67,47,46,.06)] ${card.tone}`}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-65">{card.label}</p>
              <span className="grid size-8 place-items-center rounded-full bg-current/5 text-sm">↗</span>
            </div>
            <p className="mt-8 text-3xl font-bold tracking-[-0.05em]">{card.value}</p>
            <div className="mt-3 flex items-center gap-2 text-xs"><span className="rounded-full bg-white/45 px-2 py-1 font-bold">{card.change}</span><span className="opacity-60">{card.note}</span></div>
          </article>
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6">
          <div className="flex items-start justify-between">
            <div><p className="text-sm font-bold">Revenue overview</p><p className="mt-1 text-xs text-[#998b84]">Collected revenue over the last 7 months</p></div>
            <span className="rounded-lg bg-[#f4efe9] px-3 py-2 text-xs font-semibold text-[#756861]">Jan — Jul</span>
          </div>
          <div className="mt-8 h-72 w-full">
            <svg viewBox="0 0 700 260" className="h-full w-full" role="img" aria-label="Revenue increased from January to July">
              {[30, 85, 140, 195, 250].map((y) => <line key={y} x1="40" y1={y} x2="680" y2={y} stroke="#eee8e1" strokeWidth="1" />)}
              <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c4dae8" stopOpacity=".75" /><stop offset="1" stopColor="#c4dae8" stopOpacity=".05" /></linearGradient></defs>
              <path d="M45 202 C95 185 125 188 150 170 S225 150 250 158 S330 130 350 120 S425 138 450 108 S525 80 550 92 S625 50 675 45 L675 250 L45 250Z" fill="url(#chartFill)" />
              <path d="M45 202 C95 185 125 188 150 170 S225 150 250 158 S330 130 350 120 S425 138 450 108 S525 80 550 92 S625 50 675 45" fill="none" stroke="#432f2e" strokeWidth="4" strokeLinecap="round" />
              {['Jan','Feb','Mar','Apr','May','Jun','Jul'].map((month, index) => <text key={month} x={45 + index * 105} y="258" fontSize="11" fill="#998b84">{month}</text>)}
            </svg>
          </div>
        </article>

        <article className="rounded-2xl border border-[#e5dcd2] bg-white p-5 shadow-[0_8px_30px_rgba(67,47,46,.04)] sm:p-6">
          <p className="text-sm font-bold">Order mix</p><p className="mt-1 text-xs text-[#998b84]">Services by revenue this month</p>
          <div className="mx-auto mt-8 grid size-44 place-items-center rounded-full bg-[conic-gradient(#432f2e_0_46%,#c4dae8_46%_72%,#feefb8_72%_90%,#e9ded4_90%)]">
            <div className="grid size-28 place-items-center rounded-full bg-white text-center"><div><b className="block text-2xl tracking-tight">386</b><span className="text-[10px] uppercase tracking-wider text-[#998b84]">Orders</span></div></div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-xs">
            {[['#432f2e','Wash & Fold','46%'],['#c4dae8','Dry Cleaning','26%'],['#feefb8','Pickup','18%'],['#e9ded4','Self Service','10%']].map(([color,label,value]) => (
              <div key={label} className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${color === '#432f2e' ? 'bg-[#432f2e]' : color === '#c4dae8' ? 'bg-[#c4dae8]' : color === '#feefb8' ? 'bg-[#feefb8]' : 'bg-[#e9ded4]'}`} /><span className="text-[#756861]">{label}</span><b className="ml-auto">{value}</b></div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-5 overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white shadow-[0_8px_30px_rgba(67,47,46,.04)]">
        <div className="flex items-center justify-between border-b border-[#eee7df] px-5 py-5 sm:px-6"><div><h2 className="text-sm font-bold">Recent orders</h2><p className="mt-1 text-xs text-[#998b84]">Latest activity across all services</p></div><a href="/dashboard/sales-orders" className="text-xs font-bold text-[#432f2e]">View all →</a></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-[0.14em] text-[#998b84]"><tr>{['Order','Customer','Service','Amount','Status'].map((head) => <th key={head} className="px-6 py-3 font-bold">{head}</th>)}</tr></thead>
            <tbody>{orders.map((order) => <tr key={order[0]} className="border-t border-[#f0eae3]"><td className="px-6 py-4 font-bold">{order[0]}</td><td className="px-6 py-4">{order[1]}</td><td className="px-6 py-4 text-[#756861]">{order[2]}</td><td className="px-6 py-4 font-semibold">{order[3]}</td><td className="px-6 py-4"><span className="rounded-full bg-[#eff4e8] px-2.5 py-1 text-xs font-bold text-[#58713e]">{order[4]}</span></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  )
}
