'use client'

import Link from 'next/link'
import { useState } from 'react'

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
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (visible ? 'text' : 'password') : type

  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-[#6f625b]">{label}</span>
      <div className="relative">
        <input
          className={`w-full rounded-2xl border border-[#d9cec1] bg-white py-3.5 pl-4 text-sm outline-none transition focus:border-[#432f2e] focus:ring-4 focus:ring-[#c4dae8]/50 ${
            isPassword ? 'pr-12' : 'pr-4'
          }`}
          name={name}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            title={visible ? 'Hide password' : 'Show password'}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#7a6d67] transition hover:text-[#2b211f]"
          >
            {visible ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
    </label>
  )
}

export default function AuthForm({ initialError }: { initialError?: string }) {
  return (
    <div className="w-full max-w-md">
      <Link href="/" className="mb-10 inline-flex items-center gap-3 text-sm font-extrabold tracking-tight text-[#432f2e]">
        <img
          src="/yellowbell-logo.png"
          alt="Yellowbell Laundry Station"
          className="size-10 rounded-full object-cover"
        />
        YELLOWBELL
      </Link>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8a776d]">Shop &amp; Counter Access</p>
      <h1 className="text-4xl font-bold tracking-[-0.05em] text-[#2b211f]">Welcome back.</h1>
      <p className="mt-3 text-sm leading-6 text-[#746863]">
        Sign in with your assigned Owner or Cashier account to continue.
      </p>

      <form action="/api/app-auth/login" method="post" className="mt-8 space-y-5">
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