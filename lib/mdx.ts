import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDir = path.join(process.cwd(), 'content')

export type ArticleMeta = {
  slug: string
  title: string
  description: string
}

export function getAllArticles(): ArticleMeta[] {
  const files = fs.readdirSync(contentDir)
  return files
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(contentDir, f), 'utf-8')
      const { data } = matter(raw)
      return {
        slug,
        title: (data.title as string) ?? slug,
        description: (data.description as string) ?? '',
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

export function getArticleSource(slug: string): {
  content: string
  frontmatter: ArticleMeta
} {
  const filePath = path.join(contentDir, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { content, data } = matter(raw)
  return {
    content,
    frontmatter: {
      slug,
      title: (data.title as string) ?? slug,
      description: (data.description as string) ?? '',
    },
  }
}
