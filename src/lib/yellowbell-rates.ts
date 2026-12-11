export const YELLOWBELL_RATES = {
  selfService: {
    wash: 65,
    regularDry: 60,
    heavyDry: 70,
    extraDry: 25,
    folding: 30,
  },
  fullRegular: {
    upTo7kg: 175,
    upTo8kg: 200,
    maxKgPerLoad: 8,
  },
  fullHeavy: {
    perLoad: 200,
    maxKgPerLoad: 5,
  },
  comforter: {
    single: 200,
    queen: 250,
    king: 300,
  },
} as const

export interface OrderPricingInput {
  category: 'self-service' | 'full-regular' | 'full-heavy' | 'comforter'
  // Self service options
  loads?: number
  wash?: boolean
  dryType?: 'none' | 'regular' | 'heavy'
  extraDryCycles?: number
  folding?: boolean
  // Full service weight
  weightKg?: number
  // Comforter options
  comforterSize?: 'single' | 'queen' | 'king'
  comforterQty?: number
}

export function calculateLaundryOrder(input: OrderPricingInput): {
  total: number
  summary: string
  weightOrQty: number
} {
  if (input.category === 'self-service') {
    const loads = Math.max(1, Math.floor(input.loads || 1))
    const extraCycles = Math.max(0, Math.floor(input.extraDryCycles || 0))
    const parts: string[] = []
    let perLoadCost = 0

    if (input.wash) {
      perLoadCost += YELLOWBELL_RATES.selfService.wash
      parts.push('Wash (₱65)')
    }
    if (input.dryType === 'regular') {
      perLoadCost += YELLOWBELL_RATES.selfService.regularDry
      parts.push('Regular Dry 30m (₱60)')
    } else if (input.dryType === 'heavy') {
      perLoadCost += YELLOWBELL_RATES.selfService.heavyDry
      parts.push('Heavy Dry 30m (₱70)')
    }
    if (input.folding) {
      perLoadCost += YELLOWBELL_RATES.selfService.folding
      parts.push('Folding (₱30)')
    }

    const extraCost = extraCycles * YELLOWBELL_RATES.selfService.extraDry
    if (extraCycles > 0) {
      parts.push(`Extra Dry ×${extraCycles} (₱${extraCost})`)
    }

    const total = perLoadCost * loads + extraCost
    return {
      total,
      summary: `Self Service (${loads} load${loads > 1 ? 's' : ''}): ${parts.join(' + ') || 'Wash'}`,
      weightOrQty: loads,
    }
  }

  if (input.category === 'full-regular') {
    const kg = Math.max(0.5, Number(input.weightKg || 1))
    const fullLoads = Math.floor(kg / 8)
    const remainder = Number((kg % 8).toFixed(2))
    let total = fullLoads * 200
    if (remainder > 0) {
      total += remainder <= 7 ? 175 : 200
    }
    const totalLoads = fullLoads + (remainder > 0 ? 1 : 0)
    return {
      total,
      summary: `Full Service Regular (${kg} kg • ${totalLoads} load${totalLoads > 1 ? 's' : ''})`,
      weightOrQty: kg,
    }
  }

  if (input.category === 'full-heavy') {
    const kg = Math.max(0.5, Number(input.weightKg || 1))
    const loads = Math.ceil(kg / 5)
    const total = loads * YELLOWBELL_RATES.fullHeavy.perLoad
    return {
      total,
      summary: `Full Service Bedsheets/Jeans (${kg} kg • ${loads} load${loads > 1 ? 's' : ''} @ ₱200)`,
      weightOrQty: kg,
    }
  }

  // Comforter
  const size = input.comforterSize || 'single'
  const qty = Math.max(1, Math.floor(input.comforterQty || 1))
  const rate = YELLOWBELL_RATES.comforter[size]
  const label = size.charAt(0).toUpperCase() + size.slice(1)
  return {
    total: rate * qty,
    summary: `Comforter — ${label} (${qty} pc${qty > 1 ? 's' : ''} @ ₱${rate})`,
    weightOrQty: qty,
  }
}