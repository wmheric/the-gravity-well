import React from 'react'

export default function CodeBlock({
  children,
  ...props
}: React.HTMLAttributes<HTMLPreElement>) {
  return (
    <pre
      className="bg-ink-950 border border-ink-600 rounded-md px-6 py-5 my-7 overflow-x-auto font-mono text-sm text-steel-400 leading-relaxed"
      {...props}
    >
      {children}
    </pre>
  )
}
