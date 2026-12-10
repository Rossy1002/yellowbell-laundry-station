'use client'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-[#fffaf0] p-6 text-[#2b211f]">
        <main className="max-w-md rounded-3xl border border-[#e5dcd2] bg-white p-8 text-center shadow-xl">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#ffec00] font-black">YB</span>
          <h1 className="mt-5 text-2xl font-bold">Something went wrong.</h1>
          <p className="mt-3 text-sm leading-6 text-[#80736d]">Please try loading Yellowbell again.</p>
          <button onClick={reset} className="mt-6 rounded-xl bg-[#432f2e] px-5 py-3 text-sm font-bold text-white">Try again</button>
        </main>
      </body>
    </html>
  )
}
