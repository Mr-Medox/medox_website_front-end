"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, Github, Heart, Filter, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useAnalytics } from "@/hooks/use-analytics"

const projects = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform built with Laravel and React, featuring payment integration, inventory management, and admin dashboard.",
    image: "/ecommerce-platform-screenshot.jpg",
    category: "E-commerce",
    industry: "Retail",
    technologies: ["Laravel", "React.js", "MySQL", "Stripe", "TailwindCSS"],
    liveUrl: "https://demo-ecommerce.johndoe.dev",
    githubUrl: "https://github.com/johndoe/ecommerce-platform",
    featured: true,
    results: "300% increase in online sales",
    duration: "3 months",
    budget: "$15,000 - $25,000",
  },
  {
    id: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    description: "Modern analytics dashboard for SaaS applications with real-time data visualization and user management.",
    image: "/saas-dashboard-screenshot.jpg",
    category: "SaaS",
    industry: "Technology",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Chart.js"],
    liveUrl: "https://demo-saas.johndoe.dev",
    githubUrl: "https://github.com/johndoe/saas-dashboard",
    featured: true,
    results: "150% improvement in user engagement",
    duration: "2 months",
    budget: "$10,000 - $18,000",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    description: "Elegant restaurant website with online reservation system, menu management, and customer reviews.",
    image: "/restaurant-website-screenshot.jpg",
    category: "Website",
    industry: "Food & Beverage",
    technologies: ["Laravel", "Vue.js", "MySQL", "Stripe", "Bootstrap"],
    liveUrl: "https://demo-restaurant.johndoe.dev",
    githubUrl: "https://github.com/johndoe/restaurant-website",
    featured: false,
    results: "200% increase in reservations",
    duration: "1 month",
    budget: "$5,000 - $8,000",
  },
  {
    id: "portfolio-generator",
    title: "AI Portfolio Generator",
    description: "AI-powered tool that generates professional portfolios based on user input and preferences.",
    image: "/portfolio-generator-screenshot.jpg",
    category: "AI Tool",
    industry: "Technology",
    technologies: ["Next.js", "OpenAI API", "Supabase", "TailwindCSS", "Vercel"],
    liveUrl: "https://portfolio-gen.johndoe.dev",
    githubUrl: "https://github.com/johndoe/portfolio-generator",
    featured: true,
    results: "500+ portfolios generated",
    duration: "2 months",
    budget: "$12,000 - $20,000",
  },
  {
    id: "task-management",
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration, and project tracking.",
    image: "/task-management-screenshot.jpg",
    category: "Productivity",
    industry: "Business Services",
    technologies: ["React.js", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
    liveUrl: "https://demo-tasks.johndoe.dev",
    githubUrl: "https://github.com/johndoe/task-management",
    featured: false,
    results: "40% increase in team productivity",
    duration: "2.5 months",
    budget: "$8,000 - $15,000",
  },
  {
    id: "crypto-tracker",
    title: "Crypto Price Tracker",
    description: "Real-time cryptocurrency price tracking with portfolio management and price alerts.",
    image: "/crypto-tracker-screenshot.jpg",
    category: "Finance",
    industry: "Financial Services",
    technologies: ["Vue.js", "Laravel", "Redis", "CoinGecko API", "Chart.js"],
    liveUrl: "https://crypto-tracker.johndoe.dev",
    githubUrl: "https://github.com/johndoe/crypto-tracker",
    featured: false,
    results: "10,000+ active users",
    duration: "1.5 months",
    budget: "$6,000 - $12,000",
  },
]

const categories = ["All", "E-commerce", "SaaS", "Website", "AI Tool", "Productivity", "Finance"]
const industries = ["All", "Retail", "Technology", "Food & Beverage", "Business Services", "Financial Services"]

export function PortfolioCatalog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedIndustry, setSelectedIndustry] = useState("All")
  const [favorites, setFavorites] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const { trackEvent, trackPortfolioView, trackPortfolioFavorite } = useAnalytics()

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem("portfolio-favorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  const toggleFavorite = (projectId: string) => {
    const newFavorites = favorites.includes(projectId)
      ? favorites.filter(id => id !== projectId)
      : [...favorites, projectId]
    
    setFavorites(newFavorites)
    localStorage.setItem("portfolio-favorites", JSON.stringify(newFavorites))
    
    trackPortfolioFavorite(projectId, favorites.includes(projectId) ? "remove" : "add")
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
    const matchesIndustry = selectedIndustry === "All" || project.industry === selectedIndustry
    
    return matchesSearch && matchesCategory && matchesIndustry
  })

  const handleProjectClick = (project: typeof projects[0]) => {
    trackPortfolioView(project.id, project.title)
  }

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2"
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/30">
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Industry</label>
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map(industry => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        {favorites.length > 0 && (
          <Badge variant="secondary">
            {favorites.length} favorites
          </Badge>
        )}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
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
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge variant="secondary">{project.category}</Badge>
                <Badge variant="outline">{project.industry}</Badge>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                onClick={() => toggleFavorite(project.id)}
              >
                <Heart 
                  className={`h-4 w-4 ${
                    favorites.includes(project.id) 
                      ? "fill-red-500 text-red-500" 
                      : "text-muted-foreground hover:text-red-500"
                  }`} 
                />
              </Button>
            </div>
            
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  <Link 
                    href={`/portfolio/${project.id}`}
                    onClick={() => handleProjectClick(project)}
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground text-pretty line-clamp-2">
                  {project.description}
                </p>
              </div>

              {/* Results & Details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Results:</span>
                  <span className="font-medium text-primary">{project.results}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{project.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Budget:</span>
                  <span className="font-medium">{project.budget}</span>
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Technologies:</h4>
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
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button size="sm" variant="outline" asChild className="flex-1">
                  <Link 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("portfolio_external_link", { project_id: project.id, type: "live" })}
                  >
                    <ExternalLink className="mr-1 h-3 w-3" />
                    Live
                  </Link>
                </Button>
                <Button size="sm" variant="outline" asChild className="flex-1">
                  <Link 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("portfolio_external_link", { project_id: project.id, type: "github" })}
                  >
                    <Github className="mr-1 h-3 w-3" />
                    Code
                  </Link>
                </Button>
                <Button size="sm" variant="ghost" asChild className="flex-1">
                  <Link href={`/portfolio/${project.id}`}>
                    Details
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No projects found matching your criteria.</p>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("All")
              setSelectedIndustry("All")
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
