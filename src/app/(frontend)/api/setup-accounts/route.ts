import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const payload = await getPayload({ config })

    // 1. Check or create Owner account
    const existingOwner = await payload.find({
      collection: 'users',
      overrideAccess: true,
      where: { email: { equals: 'rossane.glovo@unc.edu.ph' } },
      limit: 1,
    })

    if (existingOwner.docs.length === 0) {
      await payload.create({
        collection: 'users',
        overrideAccess: true,
        data: {
          name: 'Rossane Glovo',
          email: 'rossane.glovo@unc.edu.ph',
          password: 'Password123!',
          role: 'owner',
          isActive: true,
        },
      })
    }

    // 2. Check or create Cashier account
    const existingCashier = await payload.find({
      collection: 'users',
      overrideAccess: true,
      where: { email: { equals: 'cashier@yellowbell.ph' } },
      limit: 1,
    })

    if (existingCashier.docs.length === 0) {
      await payload.create({
        collection: 'users',
        overrideAccess: true,
        data: {
          name: 'Yellowbell Cashier',
          email: 'cashier@yellowbell.ph',
          password: 'Password123!',
          role: 'cashier',
          isActive: true,
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Accounts ready! You can now log in at /login.',
      accounts: {
        owner: { email: 'rossane.glovo@unc.edu.ph', password: 'Password123!', redirectsTo: '/dashboard' },
        cashier: { email: 'cashier@yellowbell.ph', password: 'Password123!', redirectsTo: '/cashier' },
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}