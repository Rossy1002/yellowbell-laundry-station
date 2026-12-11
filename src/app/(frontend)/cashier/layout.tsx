import { redirect } from 'next/navigation'
import CashierNav from './_components/CashierNav'
import { cashierLogoutAction } from './actions'
import { getCurrentUser } from '@/lib/app-auth'

export default async function CashierLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  return (
    <div className="min-h-screen bg-[#f7f3ed] font-sans text-[#2b211f]">
      <CashierNav userName={user.name || user.email} logoutAction={cashierLogoutAction} />
      <main className="lg:ml-64">
        <div className="mx-auto max-w-[1500px] p-5 sm:p-7 lg:p-9">{children}</div>
      </main>
    </div>
  )
}