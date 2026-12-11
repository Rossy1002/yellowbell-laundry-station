'use client'

import { useActionState, useTransition } from 'react'
import {
  createStaffAccount,
  deleteStaffAccount,
  toggleStaffStatus,
  updateShopSettings,
  type SettingsState,
} from './actions'

export type StaffMember = {
  id: string | number
  name: string
  email: string
  role: string
  isActive: boolean
}

export type ShopSettingsData = {
  shopName: string
  email: string
  phone: string
  address: string
  openingTime: string
  closingTime: string
  currency: 'PHP' | 'USD'
}

const initialState: SettingsState = {}

export default function StaffManagement({
  initialStaff,
  initialSettings,
}: {
  initialStaff: StaffMember[]
  initialSettings: ShopSettingsData
}) {
  const [staffState, staffFormAction, isCreatingStaff] = useActionState(createStaffAccount, initialState)
  const [shopState, shopFormAction, isSavingShop] = useActionState(updateShopSettings, initialState)
  const [isPending, startTransition] = useTransition()

  function handleToggle(id: string | number, currentActive: boolean) {
    startTransition(async () => {
      await toggleStaffStatus(id, !currentActive)
    })
  }

  function handleDelete(id: string | number, name: string) {
    if (!confirm(`Remove staff account for ${name}?`)) return
    startTransition(async () => {
      await deleteStaffAccount(id)
    })
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Staff & Cashier Accounts Card */}
      <section className="rounded-3xl border border-[#e5dcd2] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-[#f0eae3] pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#2b211f]">Staff &amp; Cashier Accounts</h2>
            <p className="mt-1 text-xs text-[#80736d]">
              Create, activate/deactivate, or remove login accounts for your counter staff.
            </p>
          </div>
          <span className="w-fit rounded-full bg-[#feefb8] px-3 py-1 text-xs font-bold text-[#432f2e]">
            {initialStaff.length} {initialStaff.length === 1 ? 'Account' : 'Accounts'}
          </span>
        </div>

        {/* Add New Staff / Cashier Form */}
        <form action={staffFormAction} className="mt-6 grid gap-4 sm:grid-cols-4">
          <input type="hidden" name="role" value="cashier" />
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Staff full name</span>
            <input
              name="name"
              required
              placeholder="e.g. Ana Reyes"
              className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Login email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="cashier@yellowbell.ph"
              className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Temporary password</span>
            <input
              name="password"
              type="password"
              minLength={8}
              required
              placeholder="Min. 8 characters"
              className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isCreatingStaff}
              className="w-full rounded-xl bg-[#432f2e] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#2b211f] disabled:opacity-50"
            >
              {isCreatingStaff ? 'Creating...' : '+ Add Cashier'}
            </button>
          </div>
        </form>

        {staffState?.error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
            {staffState.error}
          </p>
        )}
        {staffState?.success && (
          <p className="mt-4 rounded-xl bg-[#eff4e8] px-4 py-2.5 text-xs font-semibold text-[#4b6333]">
            ✓ {staffState.success}
          </p>
        )}

        {/* Active Accounts Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#eee7df]">
          <table className="w-full min-w-[660px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-wider text-[#8c7f78]">
              <tr>
                <th className="px-5 py-3.5 font-bold">Staff Name</th>
                <th className="px-5 py-3.5 font-bold">Login Email</th>
                <th className="px-5 py-3.5 font-bold">Portal Role</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {initialStaff.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#998b84]">
                    No staff accounts found in database yet.
                  </td>
                </tr>
              )}
              {initialStaff.map((member) => {
                const isOwner = member.role === 'owner'
                return (
                  <tr key={String(member.id)} className="border-t border-[#f0eae3]">
                    <td className="px-5 py-4 font-bold text-[#2b211f]">{member.name}</td>
                    <td className="px-5 py-4 text-[#594542]">{member.email}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          isOwner ? 'bg-[#432f2e] text-white' : 'bg-[#c4dae8] text-[#2b211f]'
                        }`}
                      >
                        {isOwner ? 'Shop Owner' : 'Cashier / POS'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          member.isActive ? 'bg-[#eff4e8] text-[#4b6333]' : 'bg-[#f3ece4] text-[#8c7f78]'
                        }`}
                      >
                        {member.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {isOwner ? (
                        <span className="text-xs font-medium text-[#998b84]">Primary Owner</span>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isPending}
                            onClick={() => handleToggle(member.id, member.isActive)}
                            className="rounded-lg border border-[#dfd5ca] bg-[#faf7f2] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] transition hover:bg-[#f0e8de] disabled:opacity-50"
                          >
                            {member.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            disabled={isPending}
                            onClick={() => handleDelete(member.id, member.name)}
                            className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Business Details & Operating Hours Form (Saved to Supabase Global) */}
      <form action={shopFormAction} className="space-y-6">
        <section className="rounded-3xl border border-[#e5dcd2] bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-[#f0eae3] pb-5">
            <h2 className="text-lg font-bold text-[#2b211f]">Business details</h2>
            <p className="mt-1 text-xs text-[#80736d]">Shown across your internal records and reports.</p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Shop name</span>
              <input
                name="shopName"
                defaultValue={initialSettings.shopName}
                required
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Contact email</span>
              <input
                name="email"
                type="email"
                defaultValue={initialSettings.email}
                required
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Phone number</span>
              <input
                name="phone"
                defaultValue={initialSettings.phone}
                required
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Currency</span>
              <select
                name="currency"
                defaultValue={initialSettings.currency}
                className="w-full rounded-xl border border-[#e4dacf] bg-white px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              >
                <option value="PHP">Philippine Peso (PHP)</option>
                <option value="USD">US Dollar (USD)</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Shop address</span>
              <textarea
                name="address"
                rows={3}
                defaultValue={initialSettings.address}
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-[#e5dcd2] bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-[#f0eae3] pb-5">
            <h2 className="text-lg font-bold text-[#2b211f]">Operating hours</h2>
            <p className="mt-1 text-xs text-[#80736d]">Default hours used for shop operations.</p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Opening time</span>
              <input
                name="openingTime"
                type="time"
                defaultValue={initialSettings.openingTime}
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Closing time</span>
              <input
                name="closingTime"
                type="time"
                defaultValue={initialSettings.closingTime}
                className="w-full rounded-xl border border-[#e4dacf] px-4 py-3 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
              />
            </label>
          </div>
        </section>

        <div className="flex items-center justify-end gap-3">
          {shopState?.error && (
            <span className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700">
              {shopState.error}
            </span>
          )}
          {shopState?.success && (
            <span className="rounded-xl bg-[#eff4e8] px-4 py-2.5 text-xs font-bold text-[#4b6333]">
              ✓ {shopState.success}
            </span>
          )}
          <button
            type="submit"
            disabled={isSavingShop}
            className="rounded-xl bg-[#432f2e] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f] disabled:opacity-50"
          >
            {isSavingShop ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}