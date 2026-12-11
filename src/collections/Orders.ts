import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) =>
  req.user?.collection === 'users' && (req.user as { role?: string }).role === 'owner'

export const Orders: CollectionConfig = {
  slug: 'orders',
  access: {
    create: isAppUser,
    read: isAppUser,
    update: isAppUser,
    delete: isOwner, // Internal control: Cashier cannot delete saved orders
  },
  admin: {
    hidden: true,
    useAsTitle: 'orderNumber',
  },
  fields: [
    { name: 'orderNumber', type: 'text', required: true, unique: true },
    { name: 'customerName', type: 'text', required: true },
    { name: 'contactNumber', type: 'text' },
    {
      name: 'serviceCategory',
      type: 'select',
      required: true,
      options: [
        { label: 'Self Service', value: 'self-service' },
        { label: 'Full Service (Regular)', value: 'full-regular' },
        { label: 'Full Service (Bedsheets / Jeans)', value: 'full-heavy' },
        { label: 'Comforter', value: 'comforter' },
      ],
    },
    { name: 'serviceSummary', type: 'text', required: true },
    { name: 'weightOrQty', type: 'number', required: true, defaultValue: 1 },
    {
      name: 'fulfillment',
      type: 'select',
      required: true,
      defaultValue: 'walk-in',
      options: [
        { label: 'Walk-in / Counter Pickup', value: 'walk-in' },
        { label: 'Free Pickup & Delivery', value: 'delivery' },
      ],
    },
    { name: 'deliveryAddress', type: 'text' },
    { name: 'totalAmount', type: 'number', required: true },
    {
      name: 'paymentStatus',
      type: 'select',
      required: true,
      defaultValue: 'paid',
      options: [
        { label: 'Paid', value: 'paid' },
        { label: 'Unpaid (Receivable)', value: 'unpaid' },
      ],
    },
    {
      name: 'paymentMethod',
      type: 'select',
      defaultValue: 'cash',
      options: [
        { label: 'Cash', value: 'cash' },
        { label: 'GCash', value: 'gcash' },
        { label: 'Bank Transfer', value: 'bank' },
      ],
    },
    {
      name: 'orderStatus',
      type: 'select',
      required: true,
      defaultValue: 'washing',
      options: [
        { label: 'Washing / In Progress', value: 'washing' },
        { label: 'Ready for Pickup', value: 'ready' },
        { label: 'Out for Delivery', value: 'delivering' },
        { label: 'Completed / Claimed', value: 'completed' },
      ],
    },
    { name: 'recordedBy', type: 'text' },
  ],
  versions: false,
}