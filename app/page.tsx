import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { StatsSection } from '@/components/stats-section'
import { HowItWorks } from '@/components/how-it-works'
import { UniqueSection } from '@/components/unique-section'
import { MeetVoicesSection } from '@/components/meet-voices-section'
import { FAQSection } from '@/components/faq-section'
import { DownloadCTASection } from '@/components/download-cta-section'
import { Footer } from '@/components/footer'


export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <HowItWorks />
        <UniqueSection />
        <MeetVoicesSection />
        <FAQSection />
        <DownloadCTASection />
      </main>
      <Footer />
    </div>
  )
}