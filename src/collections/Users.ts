import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) =>
  req.user?.collection === 'users' && (req.user as { role?: string }).role === 'owner'

const readUserAccess: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  if ((req.user as { role?: string }).role === 'owner') return true
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    create: isOwner,
    delete: isOwner,
    read: readUserAccess,
    update: readUserAccess,
    unlock: isAppUser,
  },
  admin: {
    hidden: false,
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'owner',
      options: [
        { label: 'Shop Owner', value: 'owner' },
        { label: 'Cashier / Staff', value: 'cashier' },
      ],
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
  versions: false,
}