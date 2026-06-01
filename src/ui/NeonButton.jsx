import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const NeonButton = forwardRef(function NeonButton(
  { href, variant = 'primary', children, ...rest },
  ref
) {
  const base =
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition backdrop-blur'
  const styles =
    variant === 'secondary'
      ? 'border-white/15 bg-white/5 text-white/80 hover:border-cyan-300/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.18)]'
      : 'border-cyan-300/35 bg-gradient-to-r from-cyan-300/15 via-violet-300/10 to-fuchsia-300/15 text-cyan-100 hover:border-cyan-300/60 hover:shadow-[0_0_45px_rgba(34,211,238,0.22)]'

  if (href) {
    const Comp = href.startsWith('/') ? Link : 'a'
    return (
      <Comp to={href} href={href} ref={ref} className={`${base} ${styles}`} {...rest}>
        {children}
      </Comp>
    )
  }

  return (
    <button ref={ref} className={`${base} ${styles}`} {...rest}>
      {children}
    </button>
  )
})

export default NeonButton

