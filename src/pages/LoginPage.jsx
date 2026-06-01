import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signInEmail, signInGoogle } from '../firebase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleEmailLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signInEmail(email, password)
      navigate('/dashboard')
    } catch (err) {
      const msg = err?.message || 'Login failed'
      setError(msg.includes('not configured') ? 'Firebase not configured. Add .env vars.' : msg)
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogle() {
    setError('')
    setLoading(true)
    try {
      await signInGoogle()
      navigate('/dashboard')
    } catch (err) {
      const msg = err?.message || 'Google sign-in failed'
      setError(msg.includes('not configured') ? 'Firebase not configured. Add .env vars.' : msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ns-container ns-pad-lg ns-narrow">
      <div className="ns-panel ns-card">
        <h1 className="ns-heading-lg">Login</h1>

        <form onSubmit={handleEmailLogin} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          <label style={{ display: 'block' }}>
            <div style={{ fontSize: 13, marginBottom: 6 }}>Email</div>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="ns-input"
              style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }}
            />
          </label>

          <label style={{ display: 'block' }}>
            <div style={{ fontSize: 13, marginBottom: 6 }}>Password</div>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              className="ns-input"
              style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }}
            />
          </label>

          {error && <div style={{ color: '#ff7b7b', fontSize: 13 }}>{error}</div>}

          <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
            <button className="ns-button ns-btn" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>

            <button type="button" className="ns-button secondary ns-btn" onClick={handleGoogle} disabled={loading}>
              Sign in with Google
            </button>
          </div>
        </form>

        <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--muted)' }}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--cyan)', textDecoration: 'none' }}>Sign up</Link>
        </div>
      </div>
    </div>
  )
}

