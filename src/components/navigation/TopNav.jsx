import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { onAuthChange, signOutUser } from '../../firebase'
import '../../styles/TopNav.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function TopNav() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  async function handleSignOut() {
    try {
      await signOutUser()
      navigate('/login')
      setOpen(false)
    } catch (err) {
      console.error('Sign out failed:', err)
    }
  }

  return (
    <header className="ns-topnav">
      <div className="ns-topnav-inner">
        <Link to="/" className="ns-brand" onClick={() => setOpen(false)}>
          <span className="ns-badge">NS</span>
          <span className="ns-brand-text">Navatech Security</span>
        </Link>

        <nav className={`ns-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((item) => (
            <Link key={item.to} to={item.to} className="ns-link" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          {user ? (
            <>
              <span className="ns-user-email" style={{ fontSize: 12, color: 'var(--muted)' }}>
                {user.email}
              </span>
              <button
                className="ns-console"
                onClick={handleSignOut}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="ns-console" onClick={() => setOpen(false)}>
                Sign in
              </Link>
              <Link to="/signup" className="ns-console" onClick={() => setOpen(false)} style={{ background: 'rgba(0,255,255,0.2)', border: '1px solid var(--cyan)' }}>
                Sign up
              </Link>
            </>
          )}
        </nav>

        <button
          type="button"
          className="ns-hamburger"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}

