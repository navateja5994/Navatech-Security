import Hero from '../components/sections/Hero'
import StatsCards from '../components/sections/StatsCards'
import ThreatFeed from '../components/sections/ThreatFeed'
import Services from '../components/sections/Services'
import Features from '../components/sections/Features'
import Footer from '../components/sections/Footer'

export default function LandingPage() {
  return (
    <div className="ns-landing">
      <Hero />
      <StatsCards />
      <section id="threat-feed">
        <ThreatFeed />
      </section>
      <Services />
      <Features />
      <section id="contact">
        <Footer />
      </section>
    </div>
  )
}


