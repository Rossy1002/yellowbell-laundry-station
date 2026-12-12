'use client'

import { useActionState, useEffect, useState, useTransition } from 'react'
import {
  createStaffAccount,
  deleteStaffAccount,
  toggleStaffStatus,
  updateShopSettings,
  updateUserAccount,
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

function PasswordField({
  name,
  placeholder,
  required = false,
}: {
  name: string
  placeholder: string
  required?: boolean
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <input
        name={name}
        type={visible ? 'text' : 'password'}
        minLength={8}
        required={required}
        placeholder={placeholder}
        autoComplete="new-password"
        className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] py-2.5 pl-3.5 pr-10 text-sm outline-none focus:border-[#432f2e]"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        title={visible ? 'Hide password' : 'Show password'}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#7a6d67] transition hover:text-[#2b211f]"
      >
        {visible ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  )
}

export default function StaffManagement({
  initialStaff,
  initialSettings,
}: {
  initialStaff: StaffMember[]
  initialSettings: ShopSettingsData
}) {
  const [staffState, staffFormAction, isCreatingStaff] = useActionState(createStaffAccount, initialState)
  const [editUserState, editUserFormAction, isUpdatingUser] = useActionState(updateUserAccount, initialState)
  const [shopState, shopFormAction, isSavingShop] = useActionState(updateShopSettings, initialState)
  const [isPending, startTransition] = useTransition()

  const [editingMember, setEditingMember] = useState<StaffMember | null>(null)
  const [modal, setModal] = useState<{ type: 'ok' | 'err'; title: string; message: string } | null>(null)

  useEffect(() => {
    if (staffState?.success) {
      setModal({ type: 'ok', title: 'Account Created', message: staffState.success })
    } else if (staffState?.error) {
      setModal({ type: 'err', title: 'Unable to Create Account', message: staffState.error })
    }
  }, [staffState])

  useEffect(() => {
    if (editUserState?.success) {
      setModal({ type: 'ok', title: 'Changes Saved', message: editUserState.success })
      setEditingMember(null)
    } else if (editUserState?.error) {
      setModal({ type: 'err', title: 'Update Failed', message: editUserState.error })
    }
  }, [editUserState])

  useEffect(() => {
    if (shopState?.success) {
      setModal({ type: 'ok', title: 'Shop Settings Saved', message: shopState.success })
    } else if (shopState?.error) {
      setModal({ type: 'err', title: 'Save Failed', message: shopState.error })
    }
  }, [shopState])

  function handleToggle(id: string | number, currentActive: boolean, name: string) {
    startTransition(async () => {
      await toggleStaffStatus(id, !currentActive)
      setModal({
        type: 'ok',
        title: 'Status Updated',
        message: `${name} is now ${!currentActive ? 'Active' : 'Inactive'}.`,
      })
    })
  }

  function handleDelete(id: string | number, name: string) {
    if (!confirm(`Remove account for ${name}?`)) return
    startTransition(async () => {
      const res = await deleteStaffAccount(id)
      if (res?.error) {
        setModal({ type: 'err', title: 'Remove Failed', message: res.error })
      } else {
        setModal({ type: 'ok', title: 'Account Removed', message: `Removed account for ${name}.` })
      }
    })
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Centered System-Matched Confirmation Modal */}
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center whitespace-normal bg-[#2b211f]/40 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#e5dcd2] bg-[#fcfaf7] p-7 text-center shadow-2xl"
          >
            <div
              className={`mx-auto flex size-14 items-center justify-center rounded-2xl ${
                modal.type === 'ok'
                  ? 'bg-[#feefb8] text-[#432f2e]'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {modal.type === 'ok' ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-7">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-7">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-[#2b211f]">{modal.title}</h3>
            <p className="mt-1.5 whitespace-normal text-sm leading-relaxed text-[#70645e]">{modal.message}</p>

            <button
              type="button"
              onClick={() => setModal(null)}
              className="mt-6 w-full rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* User Accounts Card */}
      <section className="rounded-3xl border border-[#e5dcd2] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-[#f0eae3] pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#2b211f]">User Accounts</h2>
            <p className="mt-1 text-xs text-[#80736d]">
              Create, edit, activate/deactivate, or manage login credentials for shop owners and counter staff.
            </p>
          </div>
          <span className="w-fit whitespace-nowrap rounded-full bg-[#feefb8] px-3 py-1 text-xs font-bold text-[#432f2e]">
            {initialStaff.length} {initialStaff.length === 1 ? 'Account' : 'Accounts'}
          </span>
        </div>

        {/* Add New Account Form */}
        <form action={staffFormAction} autoComplete="off" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Full name</span>
            <input
              name="name"
              required
              autoComplete="off"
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
              autoComplete="off"
              placeholder="cashier@yellowbell.ph"
              className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Portal role</span>
            <select
              name="role"
              defaultValue="cashier"
              className="w-full rounded-xl border border-[#e4dacf] bg-[#fcfaf7] px-3.5 py-2.5 text-sm font-medium text-[#2b211f] outline-none focus:border-[#432f2e]"
            >
              <option value="cashier">Cashier</option>
              <option value="owner">Shop Owner</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Password</span>
            <PasswordField name="password" placeholder="Min. 8 characters" required />
          </label>
          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              disabled={isCreatingStaff}
              className="w-full whitespace-nowrap rounded-xl bg-[#432f2e] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#2b211f] disabled:opacity-50"
            >
              {isCreatingStaff ? 'Creating...' : '+ Add Account'}
            </button>
          </div>
        </form>

        {/* Inline Edit User Panel (Works for both Owner & Staff) */}
        {editingMember && (
          <form
            key={String(editingMember.id)}
            action={editUserFormAction}
            className="mt-6 rounded-2xl border border-[#e5dcd2] bg-[#faf7f2] p-5"
          >
            <input type="hidden" name="userId" value={String(editingMember.id)} />
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#432f2e]">
                Edit Account — {editingMember.name} ({editingMember.role === 'owner' ? 'Shop Owner' : 'Cashier'})
              </p>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="text-xs font-bold text-[#80736d] hover:text-[#2b211f]"
              >
                Close ✕
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Full name</span>
                <input
                  name="name"
                  defaultValue={editingMember.name}
                  required
                  className="w-full rounded-xl border border-[#e4dacf] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">Login email</span>
                <input
                  name="email"
                  type="email"
                  defaultValue={editingMember.email}
                  required
                  className="w-full rounded-xl border border-[#e4dacf] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#432f2e]"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#432f2e]">New password (optional)</span>
                <PasswordField name="password" placeholder="Leave blank to keep" />
              </label>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={isUpdatingUser}
                  className="w-full whitespace-nowrap rounded-xl bg-[#432f2e] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#2b211f] disabled:opacity-50"
                >
                  {isUpdatingUser ? 'Saving...' : 'Save Account'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Active Accounts Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#eee7df]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#faf7f2] text-[10px] uppercase tracking-wider text-[#8c7f78]">
              <tr>
                <th className="whitespace-nowrap px-5 py-3.5 font-bold">Name</th>
                <th className="whitespace-nowrap px-5 py-3.5 font-bold">Login Email</th>
                <th className="whitespace-nowrap px-5 py-3.5 font-bold">Portal Role</th>
                <th className="whitespace-nowrap px-5 py-3.5 font-bold">Status</th>
                <th className="whitespace-nowrap px-5 py-3.5 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {initialStaff.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#998b84]">
                    No accounts found in database yet.
                  </td>
                </tr>
              )}
              {initialStaff.map((member) => {
                const isOwner = member.role === 'owner'
                const isBeingEdited = editingMember?.id === member.id
                return (
                  <tr key={String(member.id)} className="border-t border-[#f0eae3]">
                    <td className="whitespace-nowrap px-5 py-4 font-bold text-[#2b211f]">{member.name}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-[#594542]">{member.email}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                          isOwner ? 'bg-[#432f2e] text-white' : 'bg-[#c4dae8] text-[#2b211f]'
                        }`}
                      >
                        {isOwner ? 'Shop Owner' : 'Cashier'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                          member.isActive ? 'bg-[#eff4e8] text-[#4b6333]' : 'bg-[#f3ece4] text-[#8c7f78]'
                        }`}
                      >
                        {member.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingMember(isBeingEdited ? null : member)}
                          className="rounded-lg border border-[#dfd5ca] bg-[#faf7f2] px-2.5 py-1.5 text-xs font-bold text-[#432f2e] transition hover:bg-[#f0e8de]"
                        >
                          {isBeingEdited ? 'Close' : 'Edit'}
                        </button>
                        {!isOwner && (
                          <>
                            <button
                              type="button"
                              disabled={isPending}
                              onClick={() => handleToggle(member.id, member.isActive, member.name)}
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
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Business Details & Operating Hours Form */}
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