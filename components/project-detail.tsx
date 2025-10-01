"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ExternalLink, Github, ArrowLeft, CheckCircle, Lightbulb, Wrench } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

interface Project {
  id: string
  title: string
  description: string
  image: string
  category: string
  industry: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  featured: boolean
  results: string
  duration: string
  budget: string
  client: string
  challenge: string
  solution: string
  impact: string
  features: string[]
  gallery: string[]
}

interface ProjectDetailProps {
  project: Project
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/#portfolio">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Portfolio
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Project Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  {project.category}
                </Badge>
                <h1 className="text-4xl sm:text-5xl font-bold text-balance">{project.title}</h1>
                <p className="text-xl text-muted-foreground text-pretty">{project.description}</p>
              </div>

              {/* Technologies */}
              <div className="space-y-3">
                <h3 className="font-semibold">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Live Demo
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Source Code
                  </Link>
                </Button>
              </div>
            </div>

            {/* Main Project Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-lg transform rotate-3" />
              <Card className="relative overflow-hidden">
                <Image
                  src={project.gallery[selectedImage] || project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover"
                />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Project Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.gallery.map((image, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                  selectedImage === index ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} screenshot ${index + 1}`}
                  width={300}
                  height={200}
                  className="w-full h-32 object-cover rounded-lg"
                />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Project Overview */}
            <div className="space-y-8">
              <Card className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Project Overview</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Client:</span>
                      <p className="font-medium">{project.client}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Industry:</span>
                      <p className="font-medium">{project.industry}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <p className="font-medium">{project.duration}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Budget:</span>
                      <p className="font-medium">{project.budget}</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Results Achieved</h3>
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="text-lg font-semibold text-primary">{project.results}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{project.impact}</p>
                </div>
              </Card>
            </div>

            {/* Project Story */}
            <div className="space-y-8">
              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-orange-500" />
                    <h3 className="text-xl font-semibold">The Challenge</h3>
                  </div>
                  <p className="text-muted-foreground">{project.challenge}</p>
                </div>
              </Card>

              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-green-500" />
                    <h3 className="text-xl font-semibold">Our Solution</h3>
                  </div>
                  <p className="text-muted-foreground">{project.solution}</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Features */}
          <Card className="p-6 mt-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Key Features</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Interested in Similar Work?</h2>
            <p className="text-lg text-muted-foreground">
              I'd love to help you build something amazing. Let's discuss your project requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/#contact">Get In Touch</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/#portfolio">View More Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
