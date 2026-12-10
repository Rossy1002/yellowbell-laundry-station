'use client'

import { useActionState } from 'react'
import { updateShopSettings, type SettingsState } from './actions'

type Settings = {
  shopName?: string | null
  email?: string | null
  phone?: string | null
  address?: string | null
  openingTime?: string | null
  closingTime?: string | null
  currency?: 'PHP' | 'USD' | null
}

const initialState: SettingsState = {}
const inputClass = 'mt-2 w-full rounded-xl border border-[#ded4c9] bg-[#fffdf8] px-4 py-3 text-sm outline-none transition focus:border-[#432f2e] focus:ring-4 focus:ring-[#c4dae8]/40'

export default function SettingsForm({ settings }: { settings: Settings }) {
  const [state, formAction, pending] = useActionState(updateShopSettings, initialState)
  return (
    <form action={formAction} className="space-y-5">
      <section className="rounded-2xl border border-[#e5dcd2] bg-white p-5 sm:p-7">
        <div className="border-b border-[#eee7df] pb-5"><h2 className="text-base font-bold">Business details</h2><p className="mt-1 text-xs text-[#998b84]">Shown across your internal records and reports.</p></div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="text-xs font-bold text-[#665b56]">Shop name<input className={inputClass} name="shopName" defaultValue={settings.shopName ?? 'Yellowbell Laundry Station'} required /></label>
          <label className="text-xs font-bold text-[#665b56]">Contact email<input className={inputClass} name="email" type="email" defaultValue={settings.email ?? 'hello@yellowbell.ph'} required /></label>
          <label className="text-xs font-bold text-[#665b56]">Phone number<input className={inputClass} name="phone" defaultValue={settings.phone ?? '0917-580-1303'} required /></label>
          <label className="text-xs font-bold text-[#665b56]">Currency<select className={inputClass} name="currency" defaultValue={settings.currency ?? 'PHP'}><option value="PHP">Philippine Peso (PHP)</option><option value="USD">US Dollar (USD)</option></select></label>
          <label className="text-xs font-bold text-[#665b56] sm:col-span-2">Shop address<textarea className={`${inputClass} min-h-24 resize-y`} name="address" defaultValue={settings.address ?? 'Yellowbell Main Branch, Philippines'} /></label>
        </div>
      </section>
      <section className="rounded-2xl border border-[#e5dcd2] bg-white p-5 sm:p-7">
        <div className="border-b border-[#eee7df] pb-5"><h2 className="text-base font-bold">Operating hours</h2><p className="mt-1 text-xs text-[#998b84]">Default hours used for shop operations.</p></div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="text-xs font-bold text-[#665b56]">Opening time<input className={inputClass} name="openingTime" type="time" defaultValue={settings.openingTime ?? '07:00'} /></label>
          <label className="text-xs font-bold text-[#665b56]">Closing time<input className={inputClass} name="closingTime" type="time" defaultValue={settings.closingTime ?? '21:00'} /></label>
        </div>
      </section>
      {state.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.error}</p>}
      {state.success && <p role="status" className="rounded-xl bg-[#edf4e8] px-4 py-3 text-sm font-semibold text-[#58713e]">{state.success}</p>}
      <div className="flex justify-end"><button disabled={pending} className="rounded-xl bg-[#432f2e] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 disabled:opacity-60">{pending ? 'Saving…' : 'Save changes'}</button></div>
    </form>
  )
}
