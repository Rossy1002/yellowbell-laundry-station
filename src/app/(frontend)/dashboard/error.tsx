'use client'

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f3ed] p-6">
      <div className="max-w-md rounded-3xl border border-[#e5dcd2] bg-white p-8 text-center shadow-xl">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#feefb8] font-black text-[#432f2e]">!</span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">The dashboard needs a quick refresh.</h1>
        <p className="mt-3 text-sm leading-6 text-[#80736d]">Your data is safe. Try loading this section again.</p>
        <button onClick={reset} className="mt-6 rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white">Try again</button>
      </div>
    </main>
  )
}
