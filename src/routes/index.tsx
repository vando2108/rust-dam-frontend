import { createFileRoute } from '@tanstack/react-router'
import { DashboardPreview } from '@/components/landing/dashboard-preview'
import { DeveloperSection } from '@/components/landing/developer-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { HeroSection } from '@/components/landing/hero-section'
import { Navbar } from '@/components/landing/navbar'
import { StackCtaFooter } from '@/components/landing/stack-cta-footer'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="bg-oxide-grid min-h-screen bg-surface-page text-content-primary">
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <DashboardPreview />
        <FeaturesSection />
        <DeveloperSection />
        <StackCtaFooter />
      </main>
    </div>
  )
}
