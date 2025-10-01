import Link from "next/link"
import { Github, Linkedin, Instagram, Youtube, Mail } from "lucide-react"

const socialLinks = [
  { name: "GitHub", href: "https://github.com/johndoe", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/johndoe", icon: Linkedin },
  { name: "Instagram", href: "https://instagram.com/johndoe", icon: Instagram },
  { name: "YouTube", href: "https://youtube.com/@johndoe", icon: Youtube },
  { name: "Email", href: "mailto:john@johndoe.dev", icon: Mail },
]

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-primary">John Doe</h3>
            <p className="text-muted-foreground max-w-sm">
              Full-stack developer specializing in Laravel, React.js, and AI-powered development. Building the future,
              one line of code at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} John Doe. All rights reserved. Built with Next.js and TailwindCSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
