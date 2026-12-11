import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) =>
  req.user?.collection === 'users' && (req.user as { role?: string }).role === 'owner'

export const Expenses: CollectionConfig = {
  slug: 'expenses',
  access: {
    create: isAppUser,
    read: isAppUser,
    update: isOwner, // Only Owner can edit/delete recorded expenses
    delete: isOwner,
  },
  admin: {
    hidden: true,
    useAsTitle: 'title',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Laundry Supplies (Detergent, Fabcon, Bags)', value: 'supplies' },
        { label: 'Utilities (Electricity, Water, LPG)', value: 'utilities' },
        { label: 'Rent & Permits', value: 'rent' },
        { label: 'Equipment Maintenance', value: 'maintenance' },
        { label: 'Petty Cash / Miscellaneous', value: 'misc' },
      ],
    },
    { name: 'amount', type: 'number', required: true },
    { name: 'expenseDate', type: 'text', required: true },
    { name: 'notes', type: 'text' },
    { name: 'recordedBy', type: 'text' },
  ],
  versions: false,
}