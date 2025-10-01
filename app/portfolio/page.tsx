import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PortfolioCatalog } from "@/components/portfolio-catalog"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Portfolio - John Doe | Web Development Projects",
  description:
    "Explore our complete portfolio of successful web development projects. See how we've helped businesses achieve their goals with custom solutions.",
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Header */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <Badge variant="outline" className="w-fit mx-auto">
              Portfolio
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-balance">
              Our <span className="text-primary">Success Stories</span>
            </h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Every project tells a story of transformation. See how we've helped businesses 
              like yours achieve their goals with custom web solutions.
            </p>
          </div>
        </section>

        {/* Portfolio Catalog */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PortfolioCatalog />
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
