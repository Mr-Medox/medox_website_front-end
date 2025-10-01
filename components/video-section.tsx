import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, ExternalLink } from "lucide-react"
import Link from "next/link"

const videos = [
  {
    id: "laravel-react-tutorial",
    title: "Building a Full-Stack App with Laravel & React",
    description: "Complete tutorial on creating a modern web application using Laravel API and React frontend.",
    thumbnail: "/video-thumbnail-laravel-react.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "45:32",
    views: "12.5K",
    category: "Tutorial",
  },
  {
    id: "ai-coding-workflow",
    title: "My AI-Powered Development Workflow",
    description: "How I use AI tools like GitHub Copilot and ChatGPT to build applications faster and smarter.",
    thumbnail: "/video-thumbnail-ai-workflow.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "28:15",
    views: "8.2K",
    category: "Workflow",
  },
  {
    id: "nextjs-performance",
    title: "Next.js Performance Optimization Techniques",
    description: "Advanced techniques for optimizing Next.js applications for better performance and SEO.",
    thumbnail: "/video-thumbnail-nextjs-performance.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "35:48",
    views: "15.7K",
    category: "Performance",
  },
  {
    id: "database-design",
    title: "Database Design Best Practices",
    description: "Learn how to design scalable and efficient database schemas for modern web applications.",
    thumbnail: "/video-thumbnail-database-design.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "52:20",
    views: "9.8K",
    category: "Database",
  },
  {
    id: "deployment-guide",
    title: "Complete Deployment Guide: From Code to Production",
    description: "Step-by-step guide to deploying Laravel and React applications to production servers.",
    thumbnail: "/video-thumbnail-deployment.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "38:45",
    views: "11.3K",
    category: "DevOps",
  },
  {
    id: "code-review-tips",
    title: "Code Review Best Practices for Teams",
    description: "Essential tips and techniques for conducting effective code reviews in development teams.",
    thumbnail: "/video-thumbnail-code-review.jpg",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
    duration: "25:12",
    views: "6.9K",
    category: "Best Practices",
  },
]

interface VideoSectionProps {
  showVideos?: boolean
}

export function VideoSection({ showVideos = false }: VideoSectionProps) {
  const featuredVideos = videos.slice(0, 3)
  const allVideos = videos

  if (!showVideos) {
    return null
  }

  return (
    <section id="videos" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            YouTube Channel
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Learn Through <span className="text-primary">Video Tutorials</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            I share my knowledge through detailed video tutorials covering web development, AI tools, and best
            practices. Subscribe to my YouTube channel for the latest content.
          </p>
        </div>

        {/* Featured Videos */}
        <div className="space-y-12 mb-16">
          <h3 className="text-2xl font-semibold text-center">Featured Videos</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredVideos.map((video) => (
              <Card
                key={video.id}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative">
                  <div
                    className="w-full h-48 bg-muted bg-cover bg-center relative"
                    style={{
                      backgroundImage: `url(${video.thumbnail})`,
                      backgroundColor: "#f1f5f9",
                    }}
                  >
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="lg" className="rounded-full w-16 h-16 p-0" asChild>
                        <Link
                          href={`https://youtube.com/watch?v=${video.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Play className="h-6 w-6 ml-1" />
                          <span className="sr-only">Play video</span>
                        </Link>
                      </Button>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                      {video.duration}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge variant="secondary">{video.category}</Badge>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      <Link
                        href={`https://youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {video.title}
                      </Link>
                    </h4>
                    <p className="text-sm text-muted-foreground text-pretty">{video.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{video.views} views</span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link
                        href={`https://youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-1 h-3 w-3" />
                        Watch
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Videos Grid */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-center">All Videos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allVideos.map((video) => (
              <Card key={video.id} className="group hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <div
                    className="w-full h-32 bg-muted bg-cover bg-center relative"
                    style={{
                      backgroundImage: `url(${video.thumbnail})`,
                      backgroundColor: "#f1f5f9",
                    }}
                  >
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="sm" className="rounded-full w-10 h-10 p-0" asChild>
                        <Link
                          href={`https://youtube.com/watch?v=${video.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Play className="h-4 w-4 ml-0.5" />
                          <span className="sr-only">Play video</span>
                        </Link>
                      </Button>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1.5 py-0.5 rounded text-xs">
                      {video.duration}
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-xs">
                      {video.category}
                    </Badge>
                    <h4 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                      <Link
                        href={`https://youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {video.title}
                      </Link>
                    </h4>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{video.views} views</span>
                    <Button variant="ghost" size="sm" asChild className="h-6 px-2 text-xs">
                      <Link
                        href={`https://youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Watch
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* YouTube Channel CTA */}
        <div className="text-center mt-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Want more content?</h3>
            <p className="text-muted-foreground">
              Subscribe to my YouTube channel for weekly tutorials and development tips.
            </p>
            <Button size="lg" asChild>
              <Link href="https://youtube.com/@johndoe" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Subscribe on YouTube
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
