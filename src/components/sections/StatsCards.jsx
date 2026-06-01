import { useEffect, useMemo, useState } from 'react'
import '../../styles/StatsCards.css'



function useCountUp(target, duration = 900) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.floor(eased * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])

  return n
}

export default function StatsCards() {
  const items = useMemo(
    () => [
      { label: 'Threats Detected', value: 14832, icon: '🛰️' },
      { label: 'Blocked Attacks', value: 9041, icon: '🛡️' },
      { label: 'Protected Systems', value: 327, icon: '🧠' },
    ],
    []
  )

  const c1 = useCountUp(items[0].value)
  const c2 = useCountUp(items[1].value)
  const c3 = useCountUp(items[2].value)

  const counters = [c1, c2, c3]

  return (
    <section className="ns-section" aria-label="Stats">
      <h2>Operational Intelligence</h2>
      <p className="sub">Realtime defense insights with adaptive scoring.</p>

      <div className="ns-grid-3">
        {items.map((it, idx) => (
          <div key={it.label} className="ns-stat-card ns-card">
            <div className="ns-stat-top">
              <div className="ns-stat-label">{it.label}</div>
              <div className="ns-stat-icon">{it.icon}</div>
            </div>
            <div className="ns-stat-value">
              {counters[idx].toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

