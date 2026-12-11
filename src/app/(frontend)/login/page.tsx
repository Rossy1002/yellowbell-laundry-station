import config from '@payload-config'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import AuthForm from './AuthForm'
import { getCurrentUser } from '@/lib/app-auth'

export const dynamic = 'force-dynamic'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; setup?: string }>
}) {
  const { error, setup } = await searchParams
  let setupMessage = ''

  // One-time setup trigger via /login?setup=true
  if (setup === 'true') {
    try {
      const payload = await getPayload({ config })

      const existingOwner = await payload.find({
        collection: 'users',
        overrideAccess: true,
        where: { email: { equals: 'rossane.glovo@unc.edu.ph' } },
        limit: 1,
      })

      if (existingOwner.docs.length === 0) {
        await payload.create({
          collection: 'users',
          overrideAccess: true,
          data: {
            name: 'Rossane Glovo',
            email: 'rossane.glovo@unc.edu.ph',
            password: 'Password123!',
            role: 'owner',
            isActive: true,
          },
        })
      } else {
        await payload.update({
          collection: 'users',
          id: existingOwner.docs[0].id,
          overrideAccess: true,
          data: {
            password: 'Password123!',
            role: 'owner',
            isActive: true,
          },
        })
      }

      const existingCashier = await payload.find({
        collection: 'users',
        overrideAccess: true,
        where: { email: { equals: 'cashier@yellowbell.ph' } },
        limit: 1,
      })

      if (existingCashier.docs.length === 0) {
        await payload.create({
          collection: 'users',
          overrideAccess: true,
          data: {
            name: 'Yellowbell Cashier',
            email: 'cashier@yellowbell.ph',
            password: 'Password123!',
            role: 'cashier',
            isActive: true,
          },
        })
      } else {
        await payload.update({
          collection: 'users',
          id: existingCashier.docs[0].id,
          overrideAccess: true,
          data: {
            password: 'Password123!',
            role: 'cashier',
            isActive: true,
          },
        })
      }

      setupMessage = 'Accounts created! Sign in with Password123!'
    } catch (err) {
      setupMessage = `Setup error: ${err instanceof Error ? err.message : String(err)}`
    }
  }

  const user = await getCurrentUser()
  if (user) {
    const role = (user as { role?: string }).role
    redirect(role === 'cashier' ? '/cashier' : '/dashboard')
  }

  return (
    <main className="grid min-h-screen bg-[#fffaf0] lg:grid-cols-[1fr_1.05fr]">
      <section className="flex items-center justify-center px-6 py-14 sm:px-12">
        <AuthForm initialError={setupMessage || error} />
      </section>
      <section className="relative hidden overflow-hidden bg-[#ffec00] p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 size-[520px] rounded-full border-[90px] border-white/35" />
        <div className="absolute -bottom-48 -left-36 size-[600px] rounded-full border-[110px] border-[#c4dae8]/70" />
        <div className="relative z-10 flex justify-end">
          <span className="rounded-full border border-[#432f2e]/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#432f2e]">
            Shop &amp; Staff Portal
          </span>
        </div>
        <div className="relative z-10">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#432f2e]">Clean clothes. Clear numbers.</p>
          <h2 className="max-w-xl text-[clamp(4rem,7vw,8rem)] font-black leading-[0.82] tracking-[-0.07em] text-[#432f2e]">
            RUN YOUR SHOP HAPPY.
          </h2>
          <p className="mt-8 max-w-md text-base font-medium leading-7 text-[#594542]">
            Role-based access for Yellowbell shop owners and front-desk cashiers.
          </p>
        </div>
      </section>
    </main>
  )
}