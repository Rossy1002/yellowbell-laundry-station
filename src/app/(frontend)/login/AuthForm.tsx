'use client'

import Link from 'next/link'

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  placeholder: string
  autoComplete: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-[#6f625b]">{label}</span>
      <input
        className="w-full rounded-2xl border border-[#d9cec1] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#432f2e] focus:ring-4 focus:ring-[#c4dae8]/50"
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
    </label>
  )
}

export default function AuthForm({ initialError }: { initialError?: string }) {
  return (
    <div className="w-full max-w-md">
      <Link href="/" className="mb-10 inline-flex items-center gap-3 text-sm font-extrabold tracking-tight text-[#432f2e]">
        <span className="grid size-10 place-items-center rounded-full bg-[#ffec00] text-lg font-black">YB</span>
        YELLOWBELL
      </Link>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8a776d]">Shop &amp; Counter Access</p>
      <h1 className="text-4xl font-bold tracking-[-0.05em] text-[#2b211f]">Welcome back.</h1>
      <p className="mt-3 text-sm leading-6 text-[#746863]">
        Sign in with your assigned Owner or Cashier account to continue.
      </p>

      <div className="my-6 flex items-center gap-2 rounded-xl border border-[#e5dcd2] bg-[#f7f3ed] px-4 py-3 text-xs text-[#6f625b]">
        <span className="size-2 rounded-full bg-[#432f2e]" />
        Automatic role routing: <strong>Owner → Dashboard</strong> • <strong>Cashier → Counter POS</strong>
      </div>

      <form action="/api/app-auth/login" method="post" className="space-y-5">
        <input type="hidden" name="mode" value="login" />
        <Field label="Email address" name="email" type="email" placeholder="you@yellowbell.ph" autoComplete="email" />
        <Field label="Password" name="password" type="password" placeholder="At least 8 characters" autoComplete="current-password" />
        {initialError && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {initialError}
          </p>
        )}
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#432f2e] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#2b211f]">
          Sign in to portal
          <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="mt-6 text-center text-xs leading-5 text-[#998b84]">
        Need a staff account? Ask the Shop Owner to create one in Shop Settings.
      </p>
    </div>
  )
}