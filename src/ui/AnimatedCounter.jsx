import { useEffect, useState } from 'react'

export default function AnimatedCounter({ value, suffix = '' }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 900

    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.floor(eased * value))
      if (p < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [value])

  return (
    <span>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}

