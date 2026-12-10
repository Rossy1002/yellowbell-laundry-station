import config from '@payload-config'
import { getPayload } from 'payload'
import PageHeader from '../_components/PageHeader'
import SettingsForm from './SettingsForm'
import { getCurrentUser } from '@/lib/app-auth'

export default async function ShopSettingsPage() {
  const user = await getCurrentUser()
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({
    slug: 'shop-settings',
    overrideAccess: false,
    user: user ?? undefined,
  })

  return (
    <>
      <PageHeader eyebrow="Configuration" title="Shop Settings" description="Manage the details that keep Yellowbell’s day-to-day operations consistent." />
      <div className="max-w-4xl"><SettingsForm settings={settings} /></div>
    </>
  )
}
