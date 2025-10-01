import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"
import { formatDate } from "@/lib/utils"

interface BlogPostProps {
  post: {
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
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <header className="space-y-6 mb-12">
          <div className="flex items-center gap-4">
            <Badge variant="secondary">{post.category}</Badge>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-1 h-3 w-3" />
              {formatDate(post.publishedAt)}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="mr-1 h-3 w-3" />
              {post.readTime}
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance leading-tight">{post.title}</h1>

          <p className="text-xl text-muted-foreground text-pretty">{post.excerpt}</p>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-border">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-semibold">JD</span>
              </div>
              <div>
                <div className="font-medium">John Doe</div>
                <div className="text-sm text-muted-foreground">Full-Stack Developer</div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <div
            className="space-y-6 text-foreground"
            dangerouslySetInnerHTML={{
              __html: post.content
                .split("\n")
                .map((line) => {
                  // Handle headings
                  if (line.startsWith("# ")) {
                    return `<h1 class="text-3xl font-bold mt-8 mb-4 text-foreground">${line.slice(2)}</h1>`
                  }
                  if (line.startsWith("## ")) {
                    return `<h2 class="text-2xl font-semibold mt-6 mb-3 text-foreground">${line.slice(3)}</h2>`
                  }
                  if (line.startsWith("### ")) {
                    return `<h3 class="text-xl font-semibold mt-4 mb-2 text-foreground">${line.slice(4)}</h3>`
                  }

                  // Handle code blocks
                  if (line.startsWith("```")) {
                    const lang = line.slice(3)
                    return lang
                      ? `<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code class="text-sm">`
                      : `</code></pre>`
                  }

                  // Handle inline code
                  line = line.replace(/`([^`]+)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-sm">$1</code>')

                  // Handle bold text
                  line = line.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")

                  // Handle lists
                  if (line.startsWith("- ")) {
                    return `<li class="ml-4">${line.slice(2)}</li>`
                  }

                  // Handle regular paragraphs
                  if (line.trim() && !line.startsWith("<")) {
                    return `<p class="mb-4 text-muted-foreground leading-relaxed">${line}</p>`
                  }

                  return line
                })
                .join("\n"),
            }}
          />
        </div>

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="font-semibold mb-2">Enjoyed this article?</h3>
              <p className="text-sm text-muted-foreground">
                Follow me for more insights on web development and AI tools.
              </p>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="https://twitter.com/johndoe" target="_blank" rel="noopener noreferrer">
                  Follow on Twitter
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </footer>
      </div>
    </article>
  )
}
