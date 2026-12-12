import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Yellowbell Laundry Station',
    short_name: 'Yellowbell',
    description: 'Accounting Information System & Counter POS for Yellowbell Laundry Station',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#feefb8',
    theme_color: '#432f2e',
    orientation: 'any',
    icons: [
      {
        src: '/app-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/app-icon.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  }
}