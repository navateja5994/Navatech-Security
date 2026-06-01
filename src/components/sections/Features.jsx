import { useEffect } from 'react'
import '../../styles/Features.css'



const features = [
  {
    title: 'Scroll-reveal precision',
    text: 'Sections fade in as you navigate—premium motion without feeling heavy.',
  },
  {
    title: 'Cinematic gradients',
    text: 'Deep blue + violet glows with glassmorphism surfaces for enterprise feel.',
  },
  {
    title: 'Interactive hover lift',
    text: 'Cards float on hover with soft neon edges and subtle depth changes.',
  },
]

export default function Features() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.ns-reveal'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="ns-section" aria-label="Features">
      <h2>Cybersecurity Platform Experience</h2>
      <p className="sub">Smooth transitions, neon pulse effects, and responsive layouts.</p>

      <div className="ns-grid-3" style={{ gridTemplateColumns: '1fr' }}>
        {features.map((f) => (
          <div key={f.title} className="ns-stat-card ns-card ns-reveal">
            <div style={{ fontWeight: 900, fontSize: 16 }}>{f.title}</div>
            <p style={{ margin: '10px 0 0', color: 'rgba(226,232,240,0.66)', lineHeight: 1.65 }}>
              {f.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

