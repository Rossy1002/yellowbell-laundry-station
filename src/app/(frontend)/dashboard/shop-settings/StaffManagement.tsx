'use client'

import { useActionState, useTransition } from 'react'
import { createStaffAccount, toggleStaffStatus, type SettingsState } from './actions'

export type StaffMember = {
  id: string | number
  name?: string | null
  email: string
  role?: string | null
  isActive?: boolean | null
}

const initialState: SettingsState = {}

export default function StaffManagement({
  staffList,
  currentUserId,
}: {
  staffList: StaffMember[]
  currentUserId?: string | number
}) {
  const [state, formAction, isPending] = useActionState(createStaffAccount, initialState)
  const [isToggling, startToggle] = useTransition()

  return (
    <section className="mt-8 rounded-3xl border border-[#e5dcd2] bg-white p-6 sm:p-8">
      <div className="mb-6 border-b border-[#efe8df] pb-5">
        <h2 className="text-lg font-bold tracking-tight text-[#2b211f]">Staff &amp; Cashier Accounts</h2>
        <p className="mt-1 text-sm text-[#746863]">
          Create portal accounts for front-desk cashiers or additional shop owners, and manage active access.
        </p>
      </div>

      <form action={formAction} className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#6f625b]">Full name</span>
          <input
            name="name"
            type="text"
            placeholder="e.g. Maria Santos"
            required
            className="w-full rounded-2xl border border-[#d9cec1] bg-[#fffaf0]/50 px-4 py-3 text-sm outline-none focus:border-[#432f2e]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#6f625b]">Email address</span>
          <input
            name="email"
            type="email"
            placeholder="staff@yellowbell.ph"
            required
            className="w-full rounded-2xl border border-[#d9cec1] bg-[#fffaf0]/50 px-4 py-3 text-sm outline-none focus:border-[#432f2e]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#6f625b]">Temporary password</span>
          <input
            name="password"
            type="password"
            minLength={8}
            placeholder="At least 8 characters"
            required
            className="w-full rounded-2xl border border-[#d9cec1] bg-[#fffaf0]/50 px-4 py-3 text-sm outline-none focus:border-[#432f2e]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#6f625b]">Portal role</span>
          <select
            name="role"
            defaultValue="cashier"
            className="w-full rounded-2xl border border-[#d9cec1] bg-[#fffaf0]/50 px-4 py-3 text-sm outline-none focus:border-[#432f2e]"
          >
            <option value="cashier">Cashier / Staff (Counter POS)</option>
            <option value="owner">Shop Owner (Full Dashboard)</option>
          </select>
        </label>

        {state.error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 sm:col-span-2">{state.error}</p>
        )}
        {state.success && (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 sm:col-span-2">
            {state.success}
          </p>
        )}

        <div className="flex justify-end sm:col-span-2">
          <button
            type="submit"
            disabled={isPending}
            className="rounded-2xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#2b211f] disabled:opacity-60"
          >
            {isPending ? 'Creating account...' : '+ Create staff account'}
          </button>
        </div>
      </form>

      <div className="mt-8 border-t border-[#efe8df] pt-6">
        <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#6f625b]">Active &amp; Registered Accounts</h3>
        <div className="divide-y divide-[#efe8df] rounded-2xl border border-[#e5dcd2]">
          {staffList.map((member) => {
            const isSelf = String(member.id) === String(currentUserId)
            const active = member.isActive !== false
            return (
              <div key={String(member.id)} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <div>
                  <p className="text-sm font-bold text-[#2b211f]">
                    {member.name || member.email}{' '}
                    <span className="ml-2 rounded-full bg-[#f7f3ed] px-2.5 py-0.5 text-xs font-semibold text-[#594542]">
                      {member.role === 'cashier' ? 'Cashier' : 'Shop Owner'}
                    </span>
                  </p>
                  <p className="text-xs text-[#746863]">{member.email}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      active ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {active ? 'Active' : 'Deactivated'}
                  </span>
                  {!isSelf && (
                    <button
                      type="button"
                      disabled={isToggling}
                      onClick={() => startToggle(() => toggleStaffStatus(member.id, !active))}
                      className="rounded-xl border border-[#d9cec1] px-3 py-1.5 text-xs font-bold text-[#432f2e] transition hover:bg-[#f7f3ed] disabled:opacity-50"
                    >
                      {active ? 'Deactivate' : 'Activate'}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}