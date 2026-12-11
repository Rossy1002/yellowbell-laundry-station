'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const items = [
  {
    href: '/cashier',
    label: 'Counter Overview',
    icon: 'M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z',
  },
  {
    href: '/cashier/new-order',
    label: '+ New Order',
    icon: 'M12 5v14M5 12h14',
  },
  {
    href: '/cashier/orders',
    label: 'All Orders',
    icon: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2',
  },
  {
    href: '/cashier/ready',
    label: 'Ready for Pickup',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  },
  {
    href: '/cashier/deliveries',
    label: 'For Delivery',
    icon: 'M1 3h15v13H1V3Zm15 5h4l3 3v5h-7V8Zm-9 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  },
  {
    href: '/cashier/expenses',
    label: 'Daily Petty Cash',
    icon: 'M12 2v20M17 6.5c0-1.4-2.2-2.5-5-2.5S7 5.1 7 6.5 9.2 9 12 9s5 1.1 5 2.5S14.8 14 12 14s-5 1.1-5 2.5S9.2 19 12 19s5-1.1 5-2.5',
  },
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
    <nav className="space-y-1.5" aria-label="Cashier navigation">
      {items.map((item) => {
        const active = item.href === '/cashier' ? pathname === item.href : pathname.startsWith(item.href)
        const isPrimaryCta = item.href === '/cashier/new-order' && !active
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
              active
                ? 'bg-[#432f2e] text-white shadow-sm'
                : isPrimaryCta
                  ? 'bg-[#ffec00]/75 text-[#2b211f] hover:bg-[#ffec00]'
                  : 'text-[#756963] hover:bg-[#f4ede3] hover:text-[#432f2e]'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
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
        <Link href="/" className="mb-8 flex items-center gap-3 px-2 text-base font-black tracking-tight text-[#432f2e]">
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
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid size-10 place-items-center rounded-xl border border-[#ded3c7]"
          aria-label="Open cashier menu"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#2b211f]/30 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-[min(85vw,320px)] bg-[#fffdf8] p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-black text-[#432f2e]">
                <Mark /> YELLOWBELL
              </span>
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-lg bg-[#f2ebe2]">
                ×
              </button>
            </div>
            <Navigation onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  )
}