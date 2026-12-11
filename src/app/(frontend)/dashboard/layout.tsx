import { redirect } from 'next/navigation'
import DashboardNav from './_components/DashboardNav'
import { logoutAction } from './actions'
import { getCurrentUser } from '@/lib/app-auth'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const role = (user as { role?: string }).role
  if (role === 'cashier') redirect('/cashier')

  return (
    <div className="min-h-screen bg-[#f7f3ed] font-sans text-[#2b211f]">
      <DashboardNav userName={user.name || user.email} logoutAction={logoutAction} />
      <main className="lg:ml-64">
        <div className="mx-auto max-w-[1500px] p-5 sm:p-7 lg:p-9">{children}</div>
      </main>
    </div>
  )
}