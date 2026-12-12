import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Yellowbell Laundry Station',
    short_name: 'Yellowbell',
    description: 'Accounting Information System & Counter POS for Yellowbell Laundry Station',
    start_url: '/login',
    scope: '/',
    display: 'standalone',
    background_color: '#feefb8',
    theme_color: '#432f2e',
    orientation: 'any',
    icons: [
      {
        src: '/yellowbell-logo.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/yellowbell-logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}