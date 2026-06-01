import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signUpEmail, signInGoogle } from '../firebase'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleEmailSignup(e) {
    e.preventDefault()
    setError('')
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      await signUpEmail(email, password)
      navigate('/dashboard')
    } catch (err) {
      const msg = err?.message || 'Signup failed'
      if (msg.includes('not configured')) {
        setError('Firebase not configured. Add .env vars.')
      } else if (msg.includes('email-already-in-use')) {
        setError('Email already in use')
      } else {
        setError(msg)
      }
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
      const msg = err?.message || 'Google sign-up failed'
      setError(msg.includes('not configured') ? 'Firebase not configured. Add .env vars.' : msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ns-container ns-pad-lg ns-narrow">
      <div className="ns-panel ns-card">
        <h1 className="ns-heading-lg">Create Account</h1>

        <form onSubmit={handleEmailSignup} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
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

          <label style={{ display: 'block' }}>
            <div style={{ fontSize: 13, marginBottom: 6 }}>Confirm Password</div>
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              required
              className="ns-input"
              style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', color: 'var(--text)' }}
            />
          </label>

          {error && <div style={{ color: '#ff7b7b', fontSize: 13 }}>{error}</div>}

          <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
            <button className="ns-button ns-btn" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Sign up'}
            </button>

            <button type="button" className="ns-button secondary ns-btn" onClick={handleGoogle} disabled={loading}>
              Sign up with Google
            </button>
          </div>
        </form>

        <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--cyan)', textDecoration: 'none' }}>Sign in</Link>
        </div>
      </div>
    </div>
  )
}
