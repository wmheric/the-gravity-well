import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllArticles, getArticleSource } from '@/lib/mdx'
import Article from '@/components/Article'
import Heading from '@/components/Heading'
import CodeBlock from '@/components/CodeBlock'
import DiagramNaiveAscent from '@/components/diagrams/DiagramNaiveAscent'
import DiagramStraightUpFails from '@/components/diagrams/DiagramStraightUpFails'
import DiagramOrbitalMotion from '@/components/diagrams/DiagramOrbitalMotion'
import DiagramTurningIntoOrbit from '@/components/diagrams/DiagramTurningIntoOrbit'
import DiagramInheritedOrbit from '@/components/diagrams/DiagramInheritedOrbit'
import DiagramGravityAssists from '@/components/diagrams/DiagramGravityAssists'

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <Heading level={1} {...props} />,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <Heading level={2} {...props} />,
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <Heading level={3} {...props} />,
  pre: CodeBlock,
  DiagramNaiveAscent,
  DiagramStraightUpFails,
  DiagramOrbitalMotion,
  DiagramTurningIntoOrbit,
  DiagramInheritedOrbit,
  DiagramGravityAssists,
}

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  try {
    const { frontmatter } = getArticleSource(params.slug)
    return {
      title: `${frontmatter.title} — The Gravity Well`,
      description: frontmatter.description,
    }
  } catch {
    return {}
  }
}

export default async function ArticlePage({
  params,
}: {
  params: { slug: string }
}) {
  let source: string
  let title: string
  let description: string

  try {
    const { content, frontmatter } = getArticleSource(params.slug)
    source = content
    title = frontmatter.title
    description = frontmatter.description
  } catch {
    notFound()
  }

  return (
    <Article title={title!} description={description!}>
      <MDXRemote source={source!} components={components} />
    </Article>
  )
}
