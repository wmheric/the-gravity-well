import React from 'react'

type Props = {
  title: string
  description?: string
  children: React.ReactNode
}

export default function Article({ title, description, children }: Props) {
  return (
    <article className="max-w-2xl">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-bold text-warm-gray-100 leading-tight mb-3">
          {title}
        </h1>
        {description && (
          <p className="text-warm-gray-500 text-base leading-relaxed mt-3 max-w-lg">
            {description}
          </p>
        )}
        <div className="mt-7 h-px bg-ink-600" />
      </header>

      <div className="
        text-warm-gray-300 leading-[1.85] text-[16px]
        [&_p]:mb-6
        [&_a]:text-steel-400 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-steel-300 [&_a]:transition-colors
        [&_ul]:my-6 [&_ul]:space-y-2 [&_ul]:pl-0 [&_ul]:list-none
        [&_ul_li]:relative [&_ul_li]:pl-5 [&_ul_li]:before:absolute [&_ul_li]:before:left-0 [&_ul_li]:before:content-['—'] [&_ul_li]:before:text-warm-gray-600
        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-6 [&_ol]:space-y-2
        [&_ol_li]:marker:text-warm-gray-600
        [&_strong]:text-warm-gray-100 [&_strong]:font-semibold
        [&_em]:text-warm-gray-300 [&_em]:italic
        [&_code]:bg-ink-950 [&_code]:text-steel-400 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[0.85em] [&_code]:font-mono [&_code]:border [&_code]:border-ink-600
        [&_blockquote]:border-l-2 [&_blockquote]:border-amber-500 [&_blockquote]:pl-6 [&_blockquote]:my-8 [&_blockquote]:text-warm-gray-400 [&_blockquote]:italic
        [&_hr]:border-ink-600 [&_hr]:my-10
      ">
        {children}
      </div>
    </article>
  )
}
