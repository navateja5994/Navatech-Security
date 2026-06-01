import { motion } from 'framer-motion'

const dots = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  d: 2 + Math.random() * 4,
  s: 6 + Math.random() * 10,
}))

export default function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {dots.map((p) => (
        <motion.span
          key={p.id}
          className="absolute block rounded-full bg-cyan-200/80 shadow-[0_0_20px_rgba(34,211,238,0.45)]"
          style={{ width: p.s / 6, height: p.s / 6, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.25, 0.9, 0.25],
          }}
          transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

