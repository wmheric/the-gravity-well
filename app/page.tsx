import Link from 'next/link'
import { getAllArticles } from '@/lib/mdx'

export default function HomePage() {
  const articles = getAllArticles()

  return (
    <div className="max-w-2xl">
      <div className="mb-14">
        <p className="font-mono text-xs text-warm-gray-600 tracking-[0.25em] uppercase mb-4">
          A Field Guide
        </p>
        <h1 className="font-serif text-5xl font-bold text-warm-gray-100 leading-tight mb-5">
          The Gravity Well
        </h1>
        <p className="text-warm-gray-400 text-lg leading-relaxed max-w-md">
          Spaceflight is stranger than it looks. These articles try to get at the real shape of it.
        </p>
        <div className="mt-8 h-px bg-ink-600" />
      </div>

      <ul className="space-y-1">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/${article.slug}`}
              className="group flex items-start justify-between gap-6 py-5 border-b border-ink-600 hover:border-warm-gray-700 transition-colors"
            >
              <div>
                <h2 className="font-serif text-xl text-warm-gray-200 group-hover:text-warm-gray-100 transition-colors mb-1 leading-snug">
                  {article.title}
                </h2>
                <p className="text-warm-gray-500 text-sm leading-relaxed">
                  {article.description}
                </p>
              </div>
              <span className="text-warm-gray-600 group-hover:text-steel-400 font-mono text-base mt-1 shrink-0 transition-colors">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {articles.length === 0 && (
        <p className="text-warm-gray-600 text-sm font-mono">No articles yet.</p>
      )}
    </div>
  )
}
