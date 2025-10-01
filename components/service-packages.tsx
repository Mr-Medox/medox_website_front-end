import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Star, Zap, Crown } from "lucide-react"
import Link from "next/link"

const packages = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for small businesses and startups",
    price: "Starting at $2,500",
    duration: "2-4 weeks",
    icon: Zap,
    features: [
      "Responsive website design",
      "Up to 5 pages",
      "Contact form integration",
      "Basic SEO optimization",
      "Mobile optimization",
      "1 month support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Ideal for growing businesses and established companies",
    price: "Starting at $5,000",
    duration: "4-8 weeks",
    icon: Star,
    features: [
      "Custom website design",
      "Up to 10 pages",
      "CMS integration",
      "Advanced SEO optimization",
      "Analytics setup",
      "E-commerce functionality",
      "3 months support",
      "Performance optimization",
    ],
    popular: true,
    cta: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Complete digital solutions for large organizations",
    price: "Starting at $10,000",
    duration: "8-16 weeks",
    icon: Crown,
    features: [
      "Custom web application",
      "Unlimited pages",
      "Advanced integrations",
      "Custom functionality",
      "User management system",
      "API development",
      "6 months support",
      "Priority support",
      "Dedicated project manager",
    ],
    popular: false,
    cta: "Contact Us",
  },
]

const addOns = [
  {
    name: "E-commerce Integration",
    price: "+$2,000",
    description: "Add online store functionality with payment processing",
  },
  {
    name: "Advanced Analytics",
    price: "+$500",
    description: "Detailed analytics and reporting dashboard",
  },
  {
    name: "Content Management System",
    price: "+$1,500",
    description: "Easy-to-use CMS for content updates",
  },
  {
    name: "SEO Optimization",
    price: "+$800",
    description: "Advanced SEO setup and optimization",
  },
  {
    name: "Mobile App Development",
    price: "+$5,000",
    description: "Native mobile app for iOS and Android",
  },
  {
    name: "Maintenance & Support",
    price: "+$200/month",
    description: "Ongoing maintenance and technical support",
  },
]

export function ServicePackages() {
  return (
    <section id="packages" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            Service Packages
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Choose Your <span className="text-primary">Perfect Package</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Transparent pricing with no hidden fees. Each package is designed to deliver 
            maximum value for your investment.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg) => {
            const Icon = pkg.icon
            return (
              <Card
                key={pkg.id}
                className={`relative group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  pkg.popular ? "ring-2 ring-primary shadow-lg" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription className="text-base">{pkg.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Pricing */}
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{pkg.price}</div>
                    <div className="text-sm text-muted-foreground">Duration: {pkg.duration}</div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">What's included:</h4>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <Button 
                    size="lg" 
                    className={`w-full ${
                      pkg.popular 
                        ? "bg-primary hover:bg-primary/90" 
                        : "bg-secondary hover:bg-secondary/90"
                    }`}
                    asChild
                  >
                    <Link href="#contact">
                      {pkg.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Add-ons */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">Add-on Services</h3>
            <p className="text-muted-foreground">
              Enhance your package with these additional services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <Card key={index} className="group hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{addon.name}</h4>
                      <Badge variant="outline">{addon.price}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{addon.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Need a Custom Solution?</h3>
            <p className="text-muted-foreground">
              We can create a tailored package that perfectly fits your unique requirements.
            </p>
            <Button size="lg" asChild>
              <Link href="#contact">
                Get Custom Quote
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
