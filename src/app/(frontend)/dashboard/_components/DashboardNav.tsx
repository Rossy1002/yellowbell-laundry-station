'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const items = [
  { href: '/dashboard', label: 'Dashboard', icon: 'M4 13h6V4H4v9Zm10 7h6v-9h-6v9ZM4 20h6v-3H4v3Zm10-13h6V4h-6v3Z' },
  { href: '/dashboard/sales-orders', label: 'Sales & Orders', icon: 'M5 5h14l-1 9H7L5 5Zm2 13h.01M17 18h.01M3 3h2' },
  { href: '/dashboard/expenses', label: 'Expenses', icon: 'M12 2v20M17 6.5c0-1.4-2.2-2.5-5-2.5S7 5.1 7 6.5 9.2 9 12 9s5 1.1 5 2.5S14.8 14 12 14s-5 1.1-5 2.5S9.2 19 12 19s5-1.1 5-2.5' },
  { href: '/dashboard/financial-report', label: 'Financial Report', icon: 'M4 20V10m5 10V4m6 16v-7m5 7V7' },
  { href: '/dashboard/shop-settings', label: 'Shop Settings', icon: 'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V20h-3v-.09a1.7 1.7 0 0 0-1.03-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7 14.7a1.7 1.7 0 0 0-1.55-1.03H5v-3h.45A1.7 1.7 0 0 0 7 9.64a1.7 1.7 0 0 0-.34-1.88L6.6 7.7l2.12-2.12.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 11.7 4.4V4h3v.4a1.7 1.7 0 0 0 1.03 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06a1.7 1.7 0 0 0-.34 1.88 1.7 1.7 0 0 0 1.55 1.03H21v3h-.06A1.7 1.7 0 0 0 19.4 15Z' },
]

function Mark() {
  return (
    <img
      src="/yellowbell-logo.png"
      alt="Yellowbell Laundry Station"
      className="size-10 rounded-full object-cover"
    />
  )
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav className="space-y-1.5" aria-label="Dashboard navigation">
      {items.map((item) => {
        const active = item.href === '/dashboard' ? pathname === item.href : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${active ? 'bg-[#432f2e] text-white shadow-sm' : 'text-[#756963] hover:bg-[#f4ede3] hover:text-[#432f2e]'}`}
          >
            <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill={item.label === 'Dashboard' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.icon} />
            </svg>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function DashboardNav({ userName, logoutAction }: { userName: string; logoutAction: () => Promise<void> }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#e8dfd5] bg-[#fffdf8] px-4 py-5 lg:flex">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2 text-base font-black tracking-tight text-[#432f2e]"><Mark /> YELLOWBELL</Link>
        <Navigation />
        <div className="mt-auto rounded-2xl bg-[#feefb8] p-3">
          <p className="truncate text-sm font-bold text-[#432f2e]">{userName}</p>
          <p className="mt-0.5 text-xs text-[#796763]">Shop owner</p>
          <form action={logoutAction}><button className="mt-3 w-full rounded-xl bg-white/75 px-3 py-2 text-xs font-bold text-[#432f2e] transition hover:bg-white">Sign out</button></form>
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#e8dfd5] bg-[#fffdf8]/95 px-5 backdrop-blur lg:hidden">
        <Link href="/" className="flex items-center gap-2 text-sm font-black text-[#432f2e]"><Mark /> YELLOWBELL</Link>
        <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-[#ded3c7]" aria-label="Open dashboard navigation">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-[#2b211f]/30 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-[min(85vw,320px)] bg-[#fffdf8] p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-10 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-black text-[#432f2e]"><Mark /> YELLOWBELL</span>
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-lg bg-[#f2ebe2]" aria-label="Close navigation">×</button>
            </div>
            <Navigation onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  )
}
