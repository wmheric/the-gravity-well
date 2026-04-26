import React from 'react'

type Props = {
  level?: 1 | 2 | 3
  children?: React.ReactNode
  className?: string
}

const styles: Record<number, string> = {
  1: 'font-serif text-2xl font-bold text-warm-gray-100 mt-0 mb-5 leading-snug',
  2: 'font-serif text-xl font-semibold text-warm-gray-200 mt-12 mb-4 leading-snug',
  3: 'font-sans text-sm font-semibold text-steel-400 uppercase tracking-[0.12em] mt-10 mb-3',
}

export default function Heading({ level = 1, children, className = '' }: Props) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3'
  return (
    <Tag className={`${styles[level]} ${className}`}>
      {children}
    </Tag>
  )
}
