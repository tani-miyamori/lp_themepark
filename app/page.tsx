import { HeroSection } from "@/components/hero-section"
import { AttractionsSection } from "@/components/attractions-section"
import { LiveStatusSection } from "@/components/live-status-section"
import { TicketSection } from "@/components/ticket-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <AttractionsSection />
      <LiveStatusSection />
      <TicketSection />
      <Footer />
    </main>
  )
}
