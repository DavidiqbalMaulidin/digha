import { HeroSection } from '@/components/landing/hero-section'
import { QuickCVBuilder } from '@/components/landing/quick-cv-builder'
import { Footer } from '@/components/landing/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <QuickCVBuilder />
      <Footer />
    </main>
  )
}
