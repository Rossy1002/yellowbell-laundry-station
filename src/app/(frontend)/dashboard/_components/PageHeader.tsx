export default function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return (
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#97887f]">{eyebrow}</p>
        <h1 className="text-3xl font-bold tracking-[-0.045em] text-[#2b211f] sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#80736d]">{description}</p>
      </div>
      {action}
    </header>
  )
}
