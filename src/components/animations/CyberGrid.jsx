import { motion } from 'framer-motion'

export default function CyberGrid() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.15),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.12),transparent_50%)]" />
      <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(34,211,238,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.15)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(circle_at_40%_20%,black,transparent_70%)]" />

      <motion.div
        className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-cyan-300/0 via-cyan-300/30 to-violet-300/0"
        animate={{ opacity: [0.2, 0.9, 0.2], y: [0, 20, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}


