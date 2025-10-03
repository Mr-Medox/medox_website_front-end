import MainLayout from "@/components/layout/main-layout"
import HeroSection from "@/components/sections/hero-section"
import ServicesSection from "@/components/sections/services-section"
import Debug from "@/components/debug"

export default function HomePage() {
  return (
    <MainLayout
      title="Portfolio Website - Professional Web Developer"
      description="Professional web developer specializing in Laravel, React, and modern web technologies. View my portfolio and get in touch for your next project."
    >
      <HeroSection />
      <ServicesSection />
      <Debug />
    </MainLayout>
  )
}
