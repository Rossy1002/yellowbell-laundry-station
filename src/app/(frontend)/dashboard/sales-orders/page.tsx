import PageHeader from '../_components/PageHeader'

const rows = [
  ['YB-1098', 'Maria Santos', 'Jun 24, 10:42 AM', 'Wash & Fold', '₱1,240', 'Ready'],
  ['YB-1097', 'Paolo Reyes', 'Jun 24, 9:18 AM', 'Dry Cleaning', '₱860', 'In progress'],
  ['YB-1096', 'Anne Cruz', 'Jun 23, 4:35 PM', 'Pickup & Delivery', '₱1,780', 'For pickup'],
  ['YB-1095', 'J. Villanueva', 'Jun 23, 2:10 PM', 'Wash & Fold', '₱940', 'Completed'],
  ['YB-1094', 'Lara Lim', 'Jun 23, 11:52 AM', 'Self Service', '₱360', 'Completed'],
  ['YB-1093', 'Carlo Garcia', 'Jun 22, 5:06 PM', 'Dry Cleaning', '₱1,120', 'Completed'],
  ['YB-1092', 'Mina Chua', 'Jun 22, 1:41 PM', 'Wash & Fold', '₱760', 'Completed'],
]

export default function SalesOrdersPage() {
  return (
    <>
      <PageHeader eyebrow="Operations" title="Sales & Orders" description="Track every laundry order from intake to customer pickup." action={<button className="rounded-xl bg-[#432f2e] px-4 py-3 text-xs font-bold text-white">+ New order</button>} />
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[['Today’s sales','₱12,480','18 orders'],['Orders in progress','24','6 due today'],['Average order','₱645','+8.2% this month']].map(([label,value,note]) => <article key={label} className="rounded-2xl border border-[#e5dcd2] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-[#998b84]">{label}</p><p className="mt-4 text-3xl font-bold tracking-tight">{value}</p><p className="mt-1 text-xs text-[#80736d]">{note}</p></article>)}
      </div>
      <section className="overflow-hidden rounded-2xl border border-[#e5dcd2] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#eee7df] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">{['All orders','In progress','Ready','Completed'].map((filter, index) => <button key={filter} className={`rounded-lg px-3 py-2 text-xs font-bold ${index === 0 ? 'bg-[#432f2e] text-white' : 'bg-[#f5f0ea] text-[#776a64]'}`}>{filter}</button>)}</div>
          <input aria-label="Search orders" placeholder="Search orders…" className="rounded-xl border border-[#e4dacf] px-4 py-2.5 text-xs outline-none focus:border-[#432f2e]" />
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left text-sm"><thead className="bg-[#faf7f2] text-[10px] uppercase tracking-wider text-[#998b84]"><tr>{['Order','Customer','Date','Service','Amount','Status'].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row[0]} className="border-t border-[#f0eae3]">{row.map((cell,index) => <td key={cell} className={`px-5 py-4 ${index === 0 || index === 4 ? 'font-bold' : index === 2 || index === 3 ? 'text-[#80736d]' : ''}`}>{index === 5 ? <span className="rounded-full bg-[#eef3e9] px-2.5 py-1 text-xs font-bold text-[#607748]">{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div>
      </section>
    </>
  )
}
