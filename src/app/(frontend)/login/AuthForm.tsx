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
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  return (
    <div className="w-full max-w-md">
      <Link href="/" className="mb-10 inline-flex items-center gap-3 text-sm font-extrabold tracking-tight text-[#432f2e]">
        <span className="grid size-10 place-items-center rounded-full bg-[#ffec00] text-lg">YB</span>
        YELLOWBELL
      </Link>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8a776d]">Shop management</p>
      <h1 className="text-4xl font-bold tracking-[-0.05em] text-[#2b211f]">{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h1>
      <p className="mt-3 text-sm leading-6 text-[#746863]">
        {mode === 'login' ? 'Sign in to view sales, expenses, reports, and shop performance.' : 'Set up secure access to your Yellowbell dashboard.'}
      </p>

      <div className="my-8 grid grid-cols-2 rounded-xl bg-[#eee7dd] p-1">
        {(['login', 'signup'] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${mode === item ? 'bg-white text-[#432f2e] shadow-sm' : 'text-[#82736b]'}`}
          >
            {item === 'login' ? 'Sign in' : 'Create account'}
          </button>
        ))}
      </div>

      <form action="/api/app-auth/login" method="post" className="space-y-5">
        <input type="hidden" name="mode" value={mode} />
        {mode === 'signup' && <Field label="Full name" name="name" placeholder="Your name" autoComplete="name" />}
        <Field label="Email address" name="email" type="email" placeholder="you@yellowbell.ph" autoComplete="email" />
        <Field label="Password" name="password" type="password" placeholder="At least 8 characters" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
        {initialError && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{initialError}</p>}
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#432f2e] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#2b211f]">
          {mode === 'login' ? 'Sign in to dashboard' : 'Create account'}
          <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="mt-6 text-center text-xs leading-5 text-[#998b84]">Your dashboard session is separate from the Yellowbell CMS admin.</p>
    </div>
  )
}
