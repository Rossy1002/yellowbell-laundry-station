'use server'

import { redirect } from 'next/navigation'
import { logoutAppUser } from '@/lib/app-auth'

export async function logoutAction() {
  await logoutAppUser()
  redirect('/')
}
