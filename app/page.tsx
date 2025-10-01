import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ServicePackages } from "@/components/service-packages"
import { PortfolioSection } from "@/components/portfolio-section"
import { VideoSection } from "@/components/video-section"
import { ContactSection } from "@/components/contact-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { CookieConsent } from "@/components/cookie-consent"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ServicePackages />
      <PortfolioSection />
      <TestimonialsSection />
      <VideoSection />
      <ContactSection />
      <Footer />
      <CookieConsent />
    </main>
  )
}
