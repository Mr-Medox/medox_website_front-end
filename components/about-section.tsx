import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Brain, Rocket, Users } from "lucide-react"

const skills = [
  { name: "Laravel", level: 95 },
  { name: "React.js", level: 90 },
  { name: "Next.js", level: 88 },
  { name: "TypeScript", level: 85 },
  { name: "PHP", level: 92 },
  { name: "JavaScript", level: 90 },
  { name: "MySQL", level: 85 },
  { name: "TailwindCSS", level: 90 },
]

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Expertise",
    description: "Proficient in both frontend and backend development with modern frameworks and technologies.",
  },
  {
    icon: Brain,
    title: "AI-Powered Development",
    description: "Leveraging AI tools and automation to build faster, smarter, and more efficient solutions.",
  },
  {
    icon: Rocket,
    title: "Performance Focused",
    description: "Optimizing applications for speed, scalability, and exceptional user experience.",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description: "Understanding business needs and translating them into powerful digital solutions.",
  },
]

const achievements = [
  { number: "50+", label: "Projects Completed" },
  { number: "5+", label: "Years Experience" },
  { number: "30+", label: "Happy Clients" },
  { number: "99%", label: "Client Satisfaction" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            About Me
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Building the Future with <span className="text-primary">Code & AI</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            I'm a passionate full-stack developer with over 5 years of experience creating modern web applications. I
            specialize in Laravel and React.js, and I'm always exploring new ways to integrate AI tools into my
            development workflow to deliver exceptional results faster.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">My Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                My journey into web development started 5 years ago when I discovered the power of creating digital
                solutions that solve real-world problems. Since then, I've been dedicated to mastering both frontend and
                backend technologies.
              </p>
              <p>
                What sets me apart is my embrace of AI tools and automation. I believe in working smarter, not harder,
                which allows me to deliver high-quality solutions in shorter timeframes while maintaining exceptional
                attention to detail.
              </p>
              <p>
                When I'm not coding, you'll find me exploring the latest tech trends, contributing to open-source
                projects, or sharing my knowledge through blog posts and tutorials.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Technical Skills</h3>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight) => {
            const Icon = highlight.icon
            return (
              <Card key={highlight.title} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4 p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground text-pretty">{highlight.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {achievements.map((achievement) => (
            <div key={achievement.label} className="text-center space-y-2">
              <div className="text-3xl sm:text-4xl font-bold text-primary">{achievement.number}</div>
              <div className="text-sm text-muted-foreground">{achievement.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
