import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Sample blog posts data - in a real app, this would come from a CMS or markdown files
const blogPosts = [
  {
    slug: "building-modern-laravel-react-apps",
    title: "Building Modern Laravel + React Applications in 2024",
    excerpt:
      "Learn how to create powerful full-stack applications by combining Laravel's robust backend with React's dynamic frontend capabilities.",
    content: "Full content would be here...",
    publishedAt: "2024-01-15",
    category: "Tutorial",
    tags: ["Laravel", "React", "Full-Stack"],
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "ai-tools-for-developers",
    title: "10 AI Tools Every Developer Should Use in 2024",
    excerpt:
      "Discover the AI tools that can supercharge your development workflow and help you build better applications faster.",
    content: "Full content would be here...",
    publishedAt: "2024-01-10",
    category: "AI & Tools",
    tags: ["AI", "Productivity", "Tools"],
    readTime: "6 min read",
    featured: true,
  },
  {
    slug: "optimizing-react-performance",
    title: "React Performance Optimization: A Complete Guide",
    excerpt: "Master the art of React performance optimization with practical techniques and real-world examples.",
    content: "Full content would be here...",
    publishedAt: "2024-01-05",
    category: "Tutorial",
    tags: ["React", "Performance", "JavaScript"],
    readTime: "12 min read",
    featured: false,
  },
  {
    slug: "laravel-best-practices-2024",
    title: "Laravel Best Practices for Scalable Applications",
    excerpt: "Essential Laravel patterns and practices for building maintainable and scalable web applications.",
    content: "Full content would be here...",
    publishedAt: "2023-12-28",
    category: "Best Practices",
    tags: ["Laravel", "PHP", "Architecture"],
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "nextjs-app-router-guide",
    title: "Next.js App Router: Everything You Need to Know",
    excerpt: "A comprehensive guide to Next.js App Router, covering routing, layouts, loading states, and more.",
    content: "Full content would be here...",
    publishedAt: "2023-12-20",
    category: "Tutorial",
    tags: ["Next.js", "React", "Web Development"],
    readTime: "15 min read",
    featured: false,
  },
  {
    slug: "database-optimization-tips",
    title: "Database Optimization Tips for Web Developers",
    excerpt:
      "Learn essential database optimization techniques to improve your application's performance and scalability.",
    content: "Full content would be here...",
    publishedAt: "2023-12-15",
    category: "Performance",
    tags: ["Database", "MySQL", "Performance"],
    readTime: "9 min read",
    featured: false,
  },
]

const categories = ["All", "Tutorial", "AI & Tools", "Best Practices", "Performance"]

export function BlogList() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="space-y-12">
      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold">Featured Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.slug} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{post.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-1 h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-pretty">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="mr-1 h-3 w-3" />
                      {formatDate(post.publishedAt)}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Posts */}
      <div className="space-y-8">
        <h2 className="text-2xl font-semibold">All Posts</h2>
        <div className="space-y-6">
          {regularPosts.map((post) => (
            <Card key={post.slug} className="group hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{post.category}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="mr-1 h-3 w-3" />
                        {formatDate(post.publishedAt)}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="mr-1 h-3 w-3" />
                        {post.readTime}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-muted-foreground text-pretty">{post.excerpt}</p>

                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center whitespace-nowrap"
                  >
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
