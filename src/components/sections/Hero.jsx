import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import '../../styles/Hero.css'



export default function Hero() {
  const full = 'Navatech Security'
  const subtitle = 'AI-powered cloud-native cyber defense platform'

  const [typed, setTyped] = useState('')

  useEffect(() => {
    let index = 0
    const id = setInterval(() => {
      index += 1
      setTyped(full.slice(0, index))
      if (index >= full.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="ns-hero" aria-label="Hero">
      <div className="ns-hero-left">
        <div className="ns-pill">
          <strong>NS</strong>
          <span style={{ color: 'rgba(226,232,240,0.70)', fontSize: 14 }}>
            Navatech Security Platform
          </span>
        </div>

        <h1>
          <span className="ns-gradient-text ns-glow">{typed}</span>
        </h1>

        <p>{subtitle}</p>

        <div className="ns-hero-actions">
          <a className="ns-button ns-btn" href="/login">
            Launch Console <ArrowRight size={16} />
          </a>
          <a className="ns-button secondary ns-btn" href="#services">
            Explore Services
          </a>
        </div>
      </div>

      <div className="ns-hero-right">
        <div className="ns-panel ns-card" style={{ animation: 'ns-float 6s ease-in-out infinite' }}>
          <div className="ns-panel-header">
            <div style={{ color: 'rgba(226,232,240,0.70)', fontWeight: 700, fontSize: 14 }}>
              Threat Monitoring
            </div>
            <div className="ns-live">
              <span className="dot" />
              <span style={{ letterSpacing: '0.08em' }}>ACTIVE</span>
            </div>
          </div>

          <div className="ns-rows">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="ns-row">
                <div>
                  <span className="ns-tag">T-{900 + i}</span>
                  <strong style={{ display: 'block', marginTop: 8 }}>Suspicious Pattern Detected</strong>
                  <small>Edge node • {8 + i} ms latency</small>
                </div>
                <div className="ns-status">Blocked</div>
              </div>
            ))}
          </div>

          <div className="ns-ai">
            <h4>AI Security Insight</h4>
            <p>
              Correlation model flagged a lateral movement attempt.
              Recommended containment action applied.
            </p>
            <div style={{ marginTop: 10, color: 'rgba(226,232,240,0.55)', fontSize: 12 }}>
              Confidence: 97.4%
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

