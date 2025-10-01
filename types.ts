export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  category: string
  tags: string[]
  readTime: string
  featured: boolean
}

export interface BlogPageProps {
  post: BlogPost
}
