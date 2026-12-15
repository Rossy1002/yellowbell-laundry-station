'use client'

import { useEffect, useState } from 'react'

export interface KpiCardItem {
  label: string
  amount: number
  change: string
  tone: string
  note: string
}

function AnimatedPeso({
  target,
  duration = 1100,
}: {
  target: number
  duration?: number
}) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || target === 0) {
      setCurrent(target)
      return
    }

    let frameId: number
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Smooth easeOutExpo curve
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setCurrent(Math.round(target * eased))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      } else {
        setCurrent(target)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [target, duration])

  const isNegative = current < 0
  return (
    <>
      {isNegative ? '-' : ''}₱{Math.abs(current).toLocaleString()}
    </>
  )
}

export default function KpiCardsGrid({ cards }: { cards: KpiCardItem[] }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, idx) => (
        <article
          key={card.label}
          className={`min-h-44 rounded-2xl border border-[#432f2e]/10 p-5 shadow-[0_8px_30px_rgba(67,47,46,.06)] ${card.tone}`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-65">{card.label}</p>
            <span className="grid size-8 place-items-center rounded-full bg-current/5 text-sm">↗</span>
          </div>
          <p className="mt-8 text-3xl font-bold tracking-[-0.05em] tabular-nums">
            <AnimatedPeso target={card.amount} duration={1050 + idx * 120} />
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="rounded-full bg-white/45 px-2 py-1 font-bold">{card.change}</span>
            <span className="opacity-60">{card.note}</span>
          </div>
        </article>
      ))}
    </section>
  )
}