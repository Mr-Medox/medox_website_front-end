import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "John Doe - Full-Stack Developer | Laravel & React.js Expert",
  description:
    "Professional full-stack developer specializing in Laravel, React.js, and AI-powered development. Building modern web applications with cutting-edge technology.",
  keywords: [
    "Full-Stack Developer",
    "Laravel",
    "React.js",
    "AI Development",
    "Web Development",
    "JavaScript",
    "PHP",
    "Next.js",
    "TypeScript",
    "API Development",
    "Database Design",
    "UI/UX Design",
  ],
  authors: [{ name: "John Doe" }],
  creator: "John Doe",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://johndoe.dev",
    title: "John Doe - Full-Stack Developer | Laravel & React.js Expert",
    description:
      "Professional full-stack developer specializing in Laravel, React.js, and AI-powered development. Building modern web applications with cutting-edge technology.",
    siteName: "John Doe Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "John Doe - Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Doe - Full-Stack Developer | Laravel & React.js Expert",
    description: "Professional full-stack developer specializing in Laravel, React.js, and AI-powered development.",
    creator: "@johndoe",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://johndoe.dev",
  },
  category: "Technology",
  generator: "Next.js",
  applicationName: "John Doe Portfolio",
  referrer: "origin-when-cross-origin",
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7c3aed" },
    { media: "(prefers-color-scheme: dark)", color: "#8b5cf6" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "John Doe",
              jobTitle: "Full-Stack Developer",
              description:
                "Professional full-stack developer specializing in Laravel, React.js, and AI-powered development.",
              url: "https://johndoe.dev",
              sameAs: ["https://github.com/johndoe", "https://linkedin.com/in/johndoe", "https://twitter.com/johndoe"],
              knowsAbout: [
                "Laravel",
                "React.js",
                "JavaScript",
                "TypeScript",
                "PHP",
                "Next.js",
                "AI Development",
                "Web Development",
                "API Development",
                "Database Design",
              ],
              worksFor: {
                "@type": "Organization",
                name: "Freelance",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
            themes={["light", "dark", "system"]}
          >
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
