import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Github, Linkedin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center hero-gradient dark:hero-gradient light:hero-gradient-light pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit glow-cyan border border-accent/30">
                Available for new projects
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                Transform Your Business with <span className="text-primary glow-purple">Custom Web Solutions</span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-muted-foreground text-balance">
                Professional web development that drives <span className="text-primary font-semibold">growth</span> and{" "}
                <span className="text-accent font-semibold">results</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty max-w-2xl">
                I help businesses like yours build modern, scalable websites and applications that convert visitors into customers. 
                From e-commerce platforms to custom web applications, I deliver solutions that work.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="group">
                <Link href="#contact">
                  Get Your Free Quote
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#portfolio">View Our Work</Link>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4">
              <span className="text-sm text-muted-foreground">Connect with me:</span>
              <div className="flex space-x-3">
                <Link
                  href="https://github.com/johndoe"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:glow-purple p-2 rounded-full hover:bg-primary/10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Link>
                <Link
                  href="https://linkedin.com/in/johndoe"
                  className="text-muted-foreground hover:text-accent transition-all duration-300 hover:glow-cyan p-2 rounded-full hover:bg-accent/10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 p-2 glow-gradient animate-pulse">
                <div className="w-full h-full rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center overflow-hidden border border-primary/20">
                  <Image
                    src="/professional-developer-headshot.png"
                    alt="John Doe - Full-Stack Developer"
                    width={300}
                    height={300}
                    className="rounded-full object-cover"
                    priority
                  />
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium shadow-lg glow-purple border border-primary/30">
                5+ Years
              </div>
              <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium shadow-lg glow-cyan border border-accent/30">
                AI Powered
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
