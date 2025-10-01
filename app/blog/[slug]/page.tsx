import { BlogPageClient } from "./page.client"
import { notFound } from "next/navigation"

const blogPosts = [
  {
    slug: "building-modern-laravel-react-apps",
    title: "Building Modern Laravel + React Applications in 2024",
    excerpt:
      "Learn how to create powerful full-stack applications by combining Laravel's robust backend with React's dynamic frontend capabilities.",
    content: `# Building Modern Laravel + React Applications in 2024

In today's web development landscape, combining Laravel's robust backend capabilities with React's dynamic frontend features creates powerful, scalable applications.

## Why Laravel + React?

Laravel provides an excellent foundation for building APIs and handling server-side logic, while React excels at creating interactive user interfaces.

## Setting Up Your Development Environment

### Backend Setup (Laravel)

\`\`\`bash
composer create-project laravel/laravel my-app-backend
cd my-app-backend
php artisan serve
\`\`\`

### Frontend Setup (React)

\`\`\`bash
npm create react-app my-app-frontend
cd my-app-frontend
npm start
\`\`\`

## Conclusion

Building modern applications with Laravel and React provides a powerful foundation for creating scalable, maintainable web applications.`,
    publishedAt: "2024-01-15",
    category: "Tutorial",
    tags: ["Laravel", "React", "Full-Stack"],
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "ai-tools-for-developers",
    title: "10 AI Tools Every Developer Should Use in 2024",
    excerpt:
      "Discover the AI tools that can supercharge your development workflow and help you build better applications faster.",
    content: `# 10 AI Tools Every Developer Should Use in 2024

Artificial Intelligence has revolutionized the way we develop software. From code generation to debugging, AI tools are becoming indispensable for modern developers.

## 1. GitHub Copilot

GitHub Copilot is an AI pair programmer that helps you write code faster and with less work.

## 2. ChatGPT for Code Review

Use ChatGPT to review your code and suggest improvements.

## Conclusion

AI tools are transforming software development, making developers more productive and helping them write better code.`,
    publishedAt: "2024-01-10",
    category: "AI & Tools",
    tags: ["AI", "Productivity", "Tools"],
    readTime: "6 min read",
    featured: true,
  },
]

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: `${post.title} - John Doe Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["John Doe"],
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return <BlogPageClient post={post} />
}
