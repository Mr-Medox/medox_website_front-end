"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogPost as BlogPostComponent } from "@/components/blog-post"

interface BlogPost {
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

interface BlogPageClientProps {
  post: BlogPost
}

export function BlogPageClient({ post }: BlogPageClientProps) {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <BlogPostComponent post={post} />
      </div>
      <Footer />
    </main>
  )
}
