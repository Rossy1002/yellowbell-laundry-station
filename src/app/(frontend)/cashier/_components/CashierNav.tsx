'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const items = [
  { href: '/cashier', label: 'Counter POS & Orders', icon: 'M5 5h14l-1 9H7L5 5Zm2 13h.01M17 18h.01M3 3h2' },
  { href: '/cashier/expenses', label: 'Daily Petty Cash', icon: 'M12 2v20M17 6.5c0-1.4-2.2-2.5-5-2.5S7 5.1 7 6.5 9.2 9 12 9s5 1.1 5 2.5S14.8 14 12 14s-5 1.1-5 2.5S9.2 19 12 19s5-1.1 5-2.5' },
]

function Mark() {
  return <span className="grid size-10 place-items-center rounded-full bg-[#ffec00] text-xs font-black text-[#432f2e]">YB</span>
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav className="space-y-1.5" aria-label="Cashier navigation">
      {items.map((item) => {
        const active = item.href === '/cashier' ? pathname === item.href : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
              active ? 'bg-[#432f2e] text-white shadow-sm' : 'text-[#756963] hover:bg-[#f4ede3] hover:text-[#432f2e]'
            }`}
          >
            <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon} />
            </svg>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function CashierNav({ userName, logoutAction }: { userName: string; logoutAction: () => Promise<void> }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#e8dfd5] bg-[#fffdf8] px-4 py-5 lg:flex">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2 text-base font-black tracking-tight text-[#432f2e]">
          <Mark /> YELLOWBELL
        </Link>
        <Navigation />
        <div className="mt-auto rounded-2xl bg-[#c4dae8]/65 p-3">
          <p className="truncate text-sm font-bold text-[#432f2e]">{userName}</p>
          <p className="mt-0.5 text-xs text-[#594542]">Cashier / Counter Staff</p>
          <form action={logoutAction}>
            <button className="mt-3 w-full rounded-xl bg-white/80 px-3 py-2 text-xs font-bold text-[#432f2e] transition hover:bg-white">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#e8dfd5] bg-[#fffdf8]/95 px-5 backdrop-blur lg:hidden">
        <Link href="/" className="flex items-center gap-2 text-sm font-black text-[#432f2e]">
          <Mark /> YELLOWBELL
        </Link>
        <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-[#ded3c7]" aria-label="Open cashier menu">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#2b211f]/30 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-[min(85vw,320px)] bg-[#fffdf8] p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-10 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-black text-[#432f2e]"><Mark /> YELLOWBELL</span>
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-lg bg-[#f2ebe2]">×</button>
            </div>
            <Navigation onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  )
}