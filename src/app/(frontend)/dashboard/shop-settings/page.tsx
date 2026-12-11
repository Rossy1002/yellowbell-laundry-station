import config from '@payload-config'
import { getPayload } from 'payload'
import PageHeader from '../_components/PageHeader'
import StaffManagement, { type ShopSettingsData, type StaffMember } from './StaffManagement'

export const dynamic = 'force-dynamic'

export default async function ShopSettingsPage() {
  const payload = await getPayload({ config })

  const [usersRes, settingsDoc] = await Promise.all([
    payload.find({
      collection: 'users',
      overrideAccess: true,
      sort: 'createdAt',
      limit: 100,
    }),
    payload.findGlobal({
      slug: 'shop-settings',
      overrideAccess: true,
    }),
  ])

  const staff: StaffMember[] = usersRes.docs.map((u) => ({
    id: u.id,
    name: String(u.name || 'Staff Member'),
    email: String(u.email || ''),
    role: String(u.role || 'cashier'),
    isActive: u.isActive !== false,
  }))

  const initialSettings: ShopSettingsData = {
    shopName: String(settingsDoc?.shopName || 'Yellowbell Laundry Station'),
    email: String(settingsDoc?.email || 'hello@yellowbell.ph'),
    phone: String(settingsDoc?.phone || '0917-580-1303'),
    address: String(settingsDoc?.address || 'Yellowbell Main Branch, Philippines'),
    openingTime: String(settingsDoc?.openingTime || '07:00'),
    closingTime: String(settingsDoc?.closingTime || '21:00'),
    currency: settingsDoc?.currency === 'USD' ? 'USD' : 'PHP',
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <PageHeader
        eyebrow="Configuration"
        title="Shop Settings"
        description="Manage staff accounts and the details that keep Yellowbell’s day-to-day operations consistent."
      />
      <StaffManagement initialStaff={staff} initialSettings={initialSettings} />
    </div>
  )
}