import { Link } from 'react-router-dom'
import '../../styles/Footer.css'



export default function Footer() {
  return (
    <footer className="ns-footer" aria-label="Footer">
      <div className="ns-footer-inner">
        <div>
          <h4>Navatech Security (NS)</h4>
          <div style={{ color: 'rgba(226,232,240,0.66)', lineHeight: 1.6 }}>
            Protecting digital futures with intelligent cybersecurity.
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <div>
            <Link to="/">Home</Link>
          </div>
          <div>
            <Link to="/blog">Threat Feed</Link>
          </div>
          <div>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Status</h4>
          <div className="ns-card" style={{ padding: 14, borderRadius: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'rgba(226,232,240,0.70)' }}>Systems</span>
              <span style={{ color: 'rgba(52,211,153,0.95)', fontWeight: 900 }}>
                Operational
              </span>
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: 'rgba(226,232,240,0.55)' }}>
              Last scan: just now
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: '22px auto 0',
          color: 'rgba(226,232,240,0.50)',
          fontSize: 12,
        }}
      >
        © {new Date().getFullYear()} Navatech Security (NS). All rights reserved.
      </div>
    </footer>
  )
}

