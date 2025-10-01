import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Globe, ShoppingCart, Bug, Search, MessageSquare, Lightbulb } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications that drive business growth and deliver exceptional user experiences.",
    features: ["Custom Design", "Mobile Responsive", "Fast Performance", "SEO Optimized"],
    price: "Starting at $2,500",
    benefits: ["Increase online presence", "Generate more leads", "Professional appearance"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Complete online stores with payment processing, inventory management, and customer management systems.",
    features: ["Payment Integration", "Inventory Management", "Order Tracking", "Customer Accounts"],
    price: "Starting at $5,000",
    benefits: ["Sell products online", "Automate sales process", "Scale your business"],
  },
  {
    icon: Bug,
    title: "Maintenance & Support",
    description: "Keep your website running smoothly with regular updates, security patches, and technical support.",
    features: ["Regular Updates", "Security Monitoring", "Performance Optimization", "24/7 Support"],
    price: "Starting at $200/month",
    benefits: ["Peace of mind", "Always up-to-date", "Better performance"],
  },
  {
    icon: Search,
    title: "SEO & Marketing",
    description: "Improve your search engine rankings and drive more organic traffic to your website.",
    features: ["Keyword Research", "Content Optimization", "Technical SEO", "Analytics Setup"],
    price: "Starting at $800",
    benefits: ["More organic traffic", "Higher search rankings", "Better visibility"],
  },
  {
    icon: MessageSquare,
    title: "Business Consulting",
    description: "Strategic guidance to help you choose the right technology solutions for your business goals.",
    features: ["Technology Planning", "Architecture Design", "Process Optimization", "Team Training"],
    price: "Starting at $150/hour",
    benefits: ["Make informed decisions", "Avoid costly mistakes", "Optimize processes"],
  },
  {
    icon: Globe,
    title: "Custom Applications",
    description: "Tailored software solutions designed specifically for your unique business requirements.",
    features: ["Custom Features", "API Integration", "User Management", "Scalable Architecture"],
    price: "Starting at $10,000",
    benefits: ["Competitive advantage", "Streamlined operations", "Future-proof solution"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            What I Can <span className="text-primary">Build For You</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            From simple landing pages to complex e-commerce platforms, I offer comprehensive web development services
            tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-pretty">{service.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">What's included:</h4>
                    <ul className="space-y-1">
                      {service.features.map((feature) => (
                        <li key={feature} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-primary">Business Benefits:</h4>
                    <ul className="space-y-1">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-primary">{service.price}</span>
                      <Button size="sm" variant="outline" asChild>
                        <Link href="#contact">Get Quote</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Need something custom?</h3>
            <p className="text-muted-foreground">
              I love working on unique projects. Let's discuss your specific requirements.
            </p>
            <Button size="lg" asChild>
              <Link href="#contact">
                <Lightbulb className="mr-2 h-4 w-4" />
                Let's Talk
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
