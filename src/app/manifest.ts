import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Yellowbell Laundry Station',
    short_name: 'Yellowbell',
    description: 'Sales and Expense Monitoring System for Yellowbell Laundry Station',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FEEFB8',
    theme_color: '#FEEFB8',
    orientation: 'portrait',
    icons: [
      {
        src: '/apple-touch-icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/app-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  }
}