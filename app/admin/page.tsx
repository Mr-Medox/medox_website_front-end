import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  MessageSquare, 
  FolderOpen, 
  BarChart3, 
  TrendingUp, 
  Eye,
  Heart,
  ExternalLink
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Total Visitors",
    value: "2,847",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Messages",
    value: "23",
    change: "+5",
    changeType: "positive" as const,
    icon: MessageSquare,
  },
  {
    title: "Portfolio Views",
    value: "1,234",
    change: "+8%",
    changeType: "positive" as const,
    icon: FolderOpen,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "+0.5%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

const recentMessages = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@company.com",
    subject: "Website Redesign Project",
    message: "We're looking to redesign our company website...",
    status: "new" as const,
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    name: "Mike Chen",
    email: "mike@startup.io",
    subject: "E-commerce Platform",
    message: "Need help building an online store...",
    status: "read" as const,
    createdAt: "4 hours ago",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@business.com",
    subject: "Mobile App Development",
    message: "Interested in developing a mobile app...",
    status: "replied" as const,
    createdAt: "1 day ago",
  },
]

const topProjects = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    views: 456,
    favorites: 23,
    category: "E-commerce",
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard",
    views: 389,
    favorites: 18,
    category: "SaaS",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    views: 234,
    favorites: 12,
    category: "Website",
  },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your website.
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" asChild>
            <Link href="/admin/analytics">
              <BarChart3 className="mr-2 h-4 w-4" />
              View Analytics
            </Link>
          </Button>
          <Button asChild>
            <Link href="/admin/messages">
              <MessageSquare className="mr-2 h-4 w-4" />
              View Messages
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                    {stat.change}
                  </span>{" "}
                  from last month
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
            <CardDescription>
              Latest inquiries from potential clients
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMessages.map((message) => (
                <div key={message.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{message.name}</p>
                      <Badge 
                        variant={
                          message.status === "new" ? "default" : 
                          message.status === "read" ? "secondary" : 
                          "outline"
                        }
                      >
                        {message.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{message.subject}</p>
                    <p className="text-xs text-muted-foreground">{message.createdAt}</p>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/admin/messages/${message.id}`}>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/admin/messages">View All Messages</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Top Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Projects</CardTitle>
            <CardDescription>
              Most viewed and favorited portfolio items
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{project.title}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>{project.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-3 w-3" />
                        <span>{project.favorites}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/admin/portfolio/${project.id}`}>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/admin/portfolio">Manage Portfolio</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" asChild>
              <Link href="/admin/portfolio/new">
                <FolderOpen className="mr-2 h-4 w-4" />
                Add Project
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/blog/new">
                <MessageSquare className="mr-2 h-4 w-4" />
                New Blog Post
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/settings">
                <BarChart3 className="mr-2 h-4 w-4" />
                Site Settings
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/analytics">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Reports
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
