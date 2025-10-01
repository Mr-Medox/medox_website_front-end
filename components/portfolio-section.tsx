import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const projects = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce platform built with Laravel and React, featuring payment integration, inventory management, and admin dashboard.",
    image: "/ecommerce-platform-screenshot.jpg",
    category: "E-commerce",
    technologies: ["Laravel", "React.js", "MySQL", "Stripe", "TailwindCSS"],
    liveUrl: "https://demo-ecommerce.johndoe.dev",
    githubUrl: "https://github.com/johndoe/ecommerce-platform",
    featured: true,
  },
  {
    id: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    description:
      "Modern analytics dashboard for SaaS applications with real-time data visualization and user management.",
    image: "/saas-dashboard-screenshot.jpg",
    category: "SaaS",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Chart.js"],
    liveUrl: "https://demo-saas.johndoe.dev",
    githubUrl: "https://github.com/johndoe/saas-dashboard",
    featured: true,
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    description: "Elegant restaurant website with online reservation system, menu management, and customer reviews.",
    image: "/restaurant-website-screenshot.jpg",
    category: "Website",
    technologies: ["Laravel", "Vue.js", "MySQL", "Stripe", "Bootstrap"],
    liveUrl: "https://demo-restaurant.johndoe.dev",
    githubUrl: "https://github.com/johndoe/restaurant-website",
    featured: false,
  },
  {
    id: "portfolio-generator",
    title: "AI Portfolio Generator",
    description: "AI-powered tool that generates professional portfolios based on user input and preferences.",
    image: "/portfolio-generator-screenshot.jpg",
    category: "AI Tool",
    technologies: ["Next.js", "OpenAI API", "Supabase", "TailwindCSS", "Vercel"],
    liveUrl: "https://portfolio-gen.johndoe.dev",
    githubUrl: "https://github.com/johndoe/portfolio-generator",
    featured: true,
  },
  {
    id: "task-management",
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team collaboration, and project tracking.",
    image: "/task-management-screenshot.jpg",
    category: "Productivity",
    technologies: ["React.js", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
    liveUrl: "https://demo-tasks.johndoe.dev",
    githubUrl: "https://github.com/johndoe/task-management",
    featured: false,
  },
  {
    id: "crypto-tracker",
    title: "Crypto Price Tracker",
    description: "Real-time cryptocurrency price tracking with portfolio management and price alerts.",
    image: "/crypto-tracker-screenshot.jpg",
    category: "Finance",
    technologies: ["Vue.js", "Laravel", "Redis", "CoinGecko API", "Chart.js"],
    liveUrl: "https://crypto-tracker.johndoe.dev",
    githubUrl: "https://github.com/johndoe/crypto-tracker",
    featured: false,
  },
]

const categories = ["All", "E-commerce", "SaaS", "Website", "AI Tool", "Productivity", "Finance"]

export function PortfolioSection() {
  const featuredProjects = projects.filter((project) => project.featured)
  const allProjects = projects

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            Our Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Success Stories That <span className="text-primary">Drive Results</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            See how we've helped businesses like yours achieve their goals with custom web solutions. 
            Each project delivered measurable results and exceeded client expectations.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-16 mb-20">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Project Image */}
              <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary/20 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform duration-300" />
                  <Card className="relative overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-64 sm:h-80 object-cover"
                    />
                  </Card>
                </div>
              </div>

              {/* Project Details */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <div className="space-y-4">
                  <Badge variant="secondary">{project.category}</Badge>
                  <h3 className="text-2xl sm:text-3xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground text-pretty">{project.description}</p>
                </div>

                {/* Technologies */}
                <div className="space-y-2">
                  <h4 className="font-medium">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild>
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Live
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </Link>
                  </Button>
                  <Button variant="ghost" asChild>
                    <Link href={`/portfolio/${project.id}`}>Learn More →</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Projects Grid */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">More Projects</h3>
            <p className="text-muted-foreground">Explore my complete portfolio of work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects
              .filter((project) => !project.featured)
              .map((project) => (
                <Card
                  key={project.id}
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="relative">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-lg">{project.title}</h4>
                      <p className="text-sm text-muted-foreground text-pretty">{project.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent">
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-1 h-3 w-3" />
                          Live
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent">
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-1 h-3 w-3" />
                          Code
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Ready to See More?</h3>
            <p className="text-muted-foreground">Explore our complete portfolio of successful projects and case studies.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/portfolio">See All Projects</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#contact">Start Your Project</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
