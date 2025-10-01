import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogList } from "@/components/blog-list"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Blog - John Doe | Full-Stack Developer Insights",
  description:
    "Read about web development, Laravel, React.js, AI tools, and modern programming techniques from a full-stack developer's perspective.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Header */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <Badge variant="outline" className="w-fit mx-auto">
              Blog
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-balance">
              Insights & <span className="text-primary">Tutorials</span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Sharing my knowledge about web development, AI tools, and modern programming techniques to help fellow
              developers build better applications.
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogList />
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
