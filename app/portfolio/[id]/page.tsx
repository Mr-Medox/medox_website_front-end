import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectDetail } from "@/components/project-detail"
import { notFound } from "next/navigation"

interface ProjectPageProps {
  params: {
    id: string
  }
}

// This would typically come from a database or CMS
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
    client: "TechStart Inc.",
    challenge: "The client needed a modern e-commerce platform that could handle high traffic and provide a seamless shopping experience for their customers.",
    solution: "We built a custom e-commerce solution using Laravel for the backend API and React.js for the frontend, with Stripe integration for secure payments and a comprehensive admin dashboard for inventory management.",
    impact: "The new platform resulted in a 300% increase in online sales, 50% reduction in cart abandonment, and 40% improvement in page load times.",
    features: [
      "Responsive design optimized for all devices",
      "Secure payment processing with Stripe",
      "Real-time inventory management",
      "Advanced search and filtering",
      "Customer account management",
      "Order tracking and notifications",
      "Admin dashboard with analytics",
      "SEO optimization",
    ],
    gallery: [
      "/ecommerce-platform-screenshot.jpg",
      "/ecommerce-product-page.jpg",
      "/ecommerce-checkout.jpg",
      "/ecommerce-admin-dashboard.jpg",
    ],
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
    client: "DataFlow Solutions",
    challenge: "The client needed a comprehensive analytics dashboard to help their users understand their data and make informed decisions.",
    solution: "We developed a modern dashboard using Next.js and TypeScript with real-time data visualization, user management, and customizable reports.",
    impact: "The dashboard led to a 150% improvement in user engagement, 60% increase in time spent on the platform, and 80% reduction in support tickets related to data understanding.",
    features: [
      "Real-time data visualization",
      "Customizable dashboards",
      "User role management",
      "Export capabilities",
      "Mobile-responsive design",
      "Advanced filtering options",
      "Automated reporting",
      "API integration",
    ],
    gallery: [
      "/saas-dashboard-screenshot.jpg",
      "/saas-analytics-charts.jpg",
      "/saas-reports.jpg",
      "/saas-user-management.jpg",
    ],
  },
  // Add more projects as needed
]

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} - John Doe | Web Development Portfolio`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <ProjectDetail project={project} />
      </div>
      <Footer />
    </main>
  )
}