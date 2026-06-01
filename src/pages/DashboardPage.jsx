import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOutUser, onAuthChange } from '../firebase'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [scanning, setScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const [showModal, setShowModal] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        setLoading(false)
      } else {
        navigate('/login')
      }
    })
    return () => unsubscribe()
  }, [navigate])

  async function handleRunScan() {
    setScanning(true)
    setScanResult(null)
    
    // Simulate scan
    setTimeout(() => {
      setScanResult({
        malware: 0,
        vulnerabilities: 2,
        suspicious: 0,
        timestamp: new Date().toLocaleTimeString(),
      })
      setScanning(false)
    }, 2500)
  }

  async function handleSignOut() {
    try {
      await signOutUser()
      navigate('/login')
    } catch (err) {
      console.error('Sign out failed:', err)
    }
  }

  if (loading) {
    return <div className="ns-container ns-pad-lg" style={{ textAlign: 'center' }}>Loading...</div>
  }

  return (
    <div className="ns-container ns-pad-lg">
      {/* Header with User Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 className="ns-heading-lg">Security Dashboard</h1>
          <p className="ns-muted">Welcome, {user?.email}</p>
        </div>
        <button
          onClick={handleSignOut}
          className="ns-button secondary ns-btn"
          style={{ padding: '10px 20px', fontSize: 13 }}
        >
          Sign out
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16, marginBottom: 32 }}>
        <div className="ns-card" style={{ padding: 20, borderLeft: '3px solid var(--cyan)' }}>
          <div className="ns-muted" style={{ fontSize: 12, marginBottom: 8 }}>THREATS BLOCKED</div>
          <div style={{ fontSize: 32, fontWeight: 'bold', color: 'var(--cyan)' }}>1,247</div>
          <div className="ns-muted" style={{ fontSize: 11, marginTop: 8 }}>+142 this week</div>
        </div>

        <div className="ns-card" style={{ padding: 20, borderLeft: '3px solid var(--violet)' }}>
          <div className="ns-muted" style={{ fontSize: 12, marginBottom: 8 }}>ACTIVE SESSIONS</div>
          <div style={{ fontSize: 32, fontWeight: 'bold', color: 'var(--violet)' }}>3</div>
          <div className="ns-muted" style={{ fontSize: 11, marginTop: 8 }}>All devices secure</div>
        </div>

        <div className="ns-card" style={{ padding: 20, borderLeft: '3px solid var(--blue)' }}>
          <div className="ns-muted" style={{ fontSize: 12, marginBottom: 8 }}>SECURITY SCORE</div>
          <div style={{ fontSize: 32, fontWeight: 'bold', color: 'var(--blue)' }}>98%</div>
          <div className="ns-muted" style={{ fontSize: 11, marginTop: 8 }}>Excellent protection</div>
        </div>
      </div>

      {/* Scan Result */}
      {scanResult && (
        <div className="ns-card" style={{ padding: 20, marginBottom: 32, borderLeft: '3px solid var(--cyan)', background: 'rgba(0,255,255,0.05)' }}>
          <h3 style={{ marginBottom: 12, color: 'var(--cyan)' }}>✓ Scan Complete</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div>
              <div className="ns-muted" style={{ fontSize: 11 }}>Malware</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: scanResult.malware === 0 ? 'var(--cyan)' : '#ff7b7b' }}>
                {scanResult.malware}
              </div>
            </div>
            <div>
              <div className="ns-muted" style={{ fontSize: 11 }}>Vulnerabilities</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: scanResult.vulnerabilities > 0 ? '#ff7b7b' : 'var(--cyan)' }}>
                {scanResult.vulnerabilities}
              </div>
            </div>
            <div>
              <div className="ns-muted" style={{ fontSize: 11 }}>Suspicious</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: 'var(--cyan)' }}>
                {scanResult.suspicious}
              </div>
            </div>
          </div>
          <div className="ns-muted" style={{ fontSize: 11, marginTop: 12 }}>
            Scanned at {scanResult.timestamp}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="ns-card" style={{ padding: 20, marginBottom: 32 }}>
        <h2 className="ns-heading-lg" style={{ marginBottom: 16 }}>Recent Activity</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {[
            { time: '2 mins ago', event: 'Blocked SQL Injection attempt', status: '🔴' },
            { time: '18 mins ago', event: 'Updated firewall rules', status: '✅' },
            { time: '1 hour ago', event: 'Detected brute force attack', status: '🔴' },
            { time: '3 hours ago', event: 'System backup completed', status: '✅' },
            { time: '6 hours ago', event: 'Malware signature updated', status: '✅' },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 12,
                borderBottom: i < 4 ? '1px solid rgba(0,255,255,0.1)' : 'none',
              }}
            >
              <div>
                <div style={{ fontSize: 13 }}>{item.event}</div>
                <div className="ns-muted" style={{ fontSize: 11, marginTop: 4 }}>{item.time}</div>
              </div>
              <div style={{ fontSize: 18 }}>{item.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="ns-card" style={{ padding: 20 }}>
        <h2 className="ns-heading-lg" style={{ marginBottom: 16 }}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <button
            className="ns-button ns-btn"
            style={{ padding: '12px 16px' }}
            onClick={handleRunScan}
            disabled={scanning}
          >
            {scanning ? 'Scanning...' : 'Run Scan'}
          </button>
          <button
            className="ns-button secondary ns-btn"
            style={{ padding: '12px 16px' }}
            onClick={() => setShowModal('reports')}
          >
            View Reports
          </button>
          <button
            className="ns-button secondary ns-btn"
            style={{ padding: '12px 16px' }}
            onClick={() => setShowModal('settings')}
          >
            Settings
          </button>
          <button
            className="ns-button secondary ns-btn"
            style={{ padding: '12px 16px' }}
            onClick={() => navigate('/contact')}
          >
            Support
          </button>
        </div>
      </div>

      {/* Modals */}
      {showModal === 'reports' && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div className="ns-card" style={{ maxWidth: 500, padding: 24, margin: 16 }}>
            <h2 style={{ marginBottom: 16 }}>Security Reports</h2>
            <div style={{ display: 'grid', gap: 12, marginBottom: 20 }}>
              <div style={{ padding: 12, background: 'rgba(0,255,255,0.1)', borderRadius: 8 }}>
                <div style={{ fontWeight: 'bold', marginBottom: 4 }}>Weekly Threat Report</div>
                <div className="ns-muted" style={{ fontSize: 12 }}>Generated Jun 1, 2026</div>
              </div>
              <div style={{ padding: 12, background: 'rgba(0,255,255,0.1)', borderRadius: 8 }}>
                <div style={{ fontWeight: 'bold', marginBottom: 4 }}>Monthly Compliance Report</div>
                <div className="ns-muted" style={{ fontSize: 12 }}>Generated May 1, 2026</div>
              </div>
              <div style={{ padding: 12, background: 'rgba(0,255,255,0.1)', borderRadius: 8 }}>
                <div style={{ fontWeight: 'bold', marginBottom: 4 }}>Incident Response Log</div>
                <div className="ns-muted" style={{ fontSize: 12 }}>Generated May 25, 2026</div>
              </div>
            </div>
            <button
              className="ns-button secondary ns-btn"
              style={{ width: '100%', padding: '10px 16px' }}
              onClick={() => setShowModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showModal === 'settings' && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div className="ns-card" style={{ maxWidth: 500, padding: 24, margin: 16 }}>
            <h2 style={{ marginBottom: 16 }}>Settings</h2>
            <div style={{ display: 'grid', gap: 16, marginBottom: 20 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ width: 18, height: 18, cursor: 'pointer' }} />
                  <span>Enable real-time alerts</span>
                </label>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ width: 18, height: 18, cursor: 'pointer' }} />
                  <span>Auto-update security rules</span>
                </label>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" style={{ width: 18, height: 18, cursor: 'pointer' }} />
                  <span>Weekly digest emails</span>
                </label>
              </div>
              <div style={{ paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="ns-muted" style={{ fontSize: 12, marginBottom: 8 }}>Account Email</div>
                <div>{user?.email}</div>
              </div>
            </div>
            <button
              className="ns-button secondary ns-btn"
              style={{ width: '100%', padding: '10px 16px' }}
              onClick={() => setShowModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

