import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-ink-600">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="group no-underline">
            <span className="font-serif text-lg text-warm-gray-100 group-hover:text-warm-gray-200 transition-colors tracking-wide">
              The Gravity Well
            </span>
          </Link>
          <span className="text-warm-gray-600 text-xs font-mono tracking-widest hidden sm:block">
            ORBITAL MECHANICS
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-14">
        {children}
      </main>

      <footer className="border-t border-ink-600 mt-auto">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <span className="text-warm-gray-600 text-sm font-serif italic">
            The Gravity Well
          </span>
          <span className="text-warm-gray-700 text-xs font-mono tracking-wider">
            EDUCATIONAL REFERENCE
          </span>
        </div>
      </footer>
    </div>
  )
}
