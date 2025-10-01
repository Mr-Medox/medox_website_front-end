import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    id: "testimonial-1",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    company: "TechStart Inc.",
    image: "/placeholder-user.jpg",
    content: "John delivered an exceptional e-commerce platform that increased our online sales by 300% in just 6 months. His attention to detail and technical expertise exceeded our expectations.",
    rating: 5,
    project: "E-commerce Platform",
    results: "300% increase in sales",
  },
  {
    id: "testimonial-2",
    name: "Michael Chen",
    role: "Founder, Digital Agency",
    company: "Digital Agency",
    image: "/placeholder-user.jpg",
    content: "The custom web application John built for us has streamlined our operations and saved us 20 hours per week. The ROI was immediate and continues to grow.",
    rating: 5,
    project: "Custom Web Application",
    results: "20 hours saved per week",
  },
  {
    id: "testimonial-3",
    name: "Emily Rodriguez",
    role: "Marketing Director, Retail Co.",
    company: "Retail Co.",
    image: "/placeholder-user.jpg",
    content: "Working with John was a game-changer for our business. He understood our vision and brought it to life with a website that perfectly represents our brand.",
    rating: 5,
    project: "Brand Website",
    results: "Perfect brand representation",
  },
  {
    id: "testimonial-4",
    name: "David Thompson",
    role: "Operations Manager, SaaS Co.",
    company: "SaaS Co.",
    image: "/placeholder-user.jpg",
    content: "The analytics dashboard John created gives us insights we never had before. It's helped us make data-driven decisions that improved our conversion rate by 150%.",
    rating: 5,
    project: "Analytics Dashboard",
    results: "150% conversion improvement",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Don't just take our word for it. Here's what business owners and decision-makers say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Quote className="h-6 w-6 text-primary" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-muted-foreground text-center italic">
                  "{testimonial.content}"
                </p>

                {/* Project & Results */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="text-center">
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.project}
                    </Badge>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-medium text-primary">
                      {testimonial.results}
                    </span>
                  </div>
                </div>

                {/* Client Info */}
                <div className="flex items-center space-x-3 pt-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Ready to Join Our Success Stories?</h3>
            <p className="text-muted-foreground">
              Let's discuss how we can help your business achieve similar results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge variant="outline" className="w-fit mx-auto">
                <Star className="mr-1 h-3 w-3" />
                4.9/5 Average Rating
              </Badge>
              <Badge variant="outline" className="w-fit mx-auto">
                50+ Happy Clients
              </Badge>
              <Badge variant="outline" className="w-fit mx-auto">
                100% Project Success Rate
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
