import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) =>
  req.user?.collection === 'users' && (req.user as { role?: string }).role === 'owner'

export const CASHIER_EXPENSE_CATEGORIES = [
  { label: 'Electricity Bill', value: 'electricity' },
  { label: 'Water & LPG', value: 'utilities' },
  { label: 'Laundry Detergent Supply', value: 'supplies' },
  { label: 'Delivery Fuel', value: 'fuel' },
  { label: 'Machine Maintenance', value: 'maintenance' },
  { label: 'Petty Cash / Miscellaneous', value: 'misc' },
] as const

export const OWNER_EXPENSE_CATEGORIES = [
  { label: 'Electricity Bill', value: 'electricity' },
  { label: 'Water & LPG', value: 'utilities' },
  { label: 'Laundry Detergent Supply', value: 'supplies' },
  { label: 'Staff Payroll', value: 'payroll' },
  { label: 'Delivery Fuel', value: 'fuel' },
  { label: 'Machine Maintenance', value: 'maintenance' },
  { label: 'Petty Cash / Miscellaneous', value: 'misc' },
] as const

export const EXPENSE_CATEGORY_LABELS: Record<string, string> = {
  electricity: 'Electricity Bill',
  utilities: 'Water & LPG',
  supplies: 'Laundry Detergent Supply',
  payroll: 'Staff Payroll',
  fuel: 'Delivery Fuel',
  maintenance: 'Machine Maintenance',
  misc: 'Petty Cash / Miscellaneous',
  rent: 'Rent & Permits',
}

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
      options: [...OWNER_EXPENSE_CATEGORIES],
    },
    { name: 'amount', type: 'number', required: true },
    { name: 'expenseDate', type: 'text', required: true },
    { name: 'notes', type: 'text' },
    { name: 'recordedBy', type: 'text' },
  ],
  versions: false,
}