'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: 'M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z',
  },
  {
    href: '/dashboard/sales-orders',
    label: 'Sales & Orders',
    icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3 6h18M16 10a4 4 0 0 1-8 0',
  },
  {
    href: '/dashboard/expenses',
    label: 'Expenses',
    icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  },
  {
    href: '/dashboard/financial-report',
    label: 'Financial Report',
    icon: 'M18 20V10M12 20V4M6 20v-6',
  },
  {
    href: '/dashboard/shop-settings',
    label: 'Shop Settings',
    icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z',
  },
]

export default function DashboardNav({
  userName,
  logoutAction,
}: {
  userName: string
  logoutAction: () => Promise<void>
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile & Tablet Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#e5dcd2] bg-[#fffdf8] px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <img src="/yellowbell-logo.png" alt="Yellowbell" className="h-7 w-7 object-contain" />
          <span className="text-sm font-extrabold tracking-tight text-[#432f2e]">YELLOWBELL</span>
        </Link>

        <div className="flex items-center gap-2">
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-lg border border-[#d6ccb8] bg-white px-2.5 py-1.5 text-xs font-bold text-[#432f2e] hover:bg-[#f5f0ea]"
            >
              Sign out
            </button>
          </form>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="rounded-lg border border-[#e5dcd2] p-2 text-[#432f2e]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Over Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#2b211f]/40" onClick={() => setOpen(false)} />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col justify-between bg-[#fffdf8] p-6 shadow-2xl">
            <div>
              <div className="mb-8 flex items-center justify-between">
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                  <img src="/yellowbell-logo.png" alt="Yellowbell" className="h-8 w-8 object-contain" />
                  <span className="text-base font-extrabold tracking-tight text-[#432f2e]">YELLOWBELL</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg border border-[#e5dcd2] p-1.5 text-[#594542]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                        active ? 'bg-[#432f2e] text-white shadow-sm' : 'text-[#594542] hover:bg-[#f2ebe2]'
                      }`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0"
                      >
                        <path d={item.icon} />
                      </svg>
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="rounded-2xl border border-[#e6ddc8] bg-[#faf4df] p-4">
              <p className="truncate text-xs font-extrabold uppercase tracking-wide text-[#432f2e]">{userName}</p>
              <p className="mt-0.5 text-xs text-[#7c6e67]">Shop owner</p>
              <form action={logoutAction} className="mt-3">
                <button
                  type="submit"
                  className="w-full rounded-xl border border-[#d6ccb8] bg-white py-2 text-xs font-bold text-[#432f2e] transition hover:bg-[#f5f0ea]"
                >
                  Sign out
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col justify-between border-r border-[#e5dcd2] bg-[#fffdf8] p-6 lg:flex">
        <div>
          <Link href="/" className="mb-8 flex items-center gap-2.5">
            <img src="/yellowbell-logo.png" alt="Yellowbell" className="h-8 w-8 object-contain" />
            <span className="text-base font-extrabold tracking-tight text-[#432f2e]">YELLOWBELL</span>
          </Link>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                    active ? 'bg-[#432f2e] text-white shadow-sm' : 'text-[#594542] hover:bg-[#f2ebe2]'
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="rounded-2xl border border-[#e6ddc8] bg-[#faf4df] p-4">
          <p className="truncate text-xs font-extrabold uppercase tracking-wide text-[#432f2e]">{userName}</p>
          <p className="mt-0.5 text-xs text-[#7c6e67]">Shop owner</p>
          <form action={logoutAction} className="mt-3">
            <button
              type="submit"
              className="w-full rounded-xl border border-[#d6ccb8] bg-white py-2 text-xs font-bold text-[#432f2e] transition hover:bg-[#f5f0ea]"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  )
}