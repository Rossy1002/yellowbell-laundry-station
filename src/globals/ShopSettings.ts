import type { GlobalConfig } from 'payload'

const isAuthorized = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'users' || req.user?.collection === 'admins'

export const ShopSettings: GlobalConfig = {
  slug: 'shop-settings',
  label: 'Shop Settings',
  access: {
    read: isAuthorized,
    update: isAuthorized,
  },
  admin: {
    group: 'Operations',
  },
  fields: [
    { name: 'shopName', type: 'text', defaultValue: 'Yellowbell Laundry Station' },
    { name: 'email', type: 'email', defaultValue: 'hello@yellowbell.ph' },
    { name: 'phone', type: 'text', defaultValue: '0917-580-1303' },
    { name: 'address', type: 'textarea', defaultValue: 'Yellowbell Main Branch, Philippines' },
    { name: 'openingTime', type: 'text', defaultValue: '07:00' },
    { name: 'closingTime', type: 'text', defaultValue: '21:00' },
    { name: 'currency', type: 'select', defaultValue: 'PHP', options: ['PHP', 'USD'] },
  ],
}
