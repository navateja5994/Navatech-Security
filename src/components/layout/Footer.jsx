import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="ns-layout-footer">
      <div className="ns-container ns-pad-lg">
        <div className="ns-footer-grid">
          <div>
            <div className="ns-footer-title">Navatech Security</div>
            <p className="ns-muted">
              Protecting Digital Futures with Intelligent Cybersecurity.
            </p>
          </div>
          <div>
            <div className="ns-footer-sub">Explore</div>
            <div className="ns-footer-links">
              <Link className="ns-footer-link" to="/blog">Blog</Link>
              <Link className="ns-footer-link" to="/contact">Contact</Link>
              <Link className="ns-footer-link" to="/assistant">AI Assistant</Link>
            </div>
          </div>
          <div>
            <div className="ns-footer-sub">Status</div>
            <div className="ns-status-card ns-card">
              <div className="ns-flex-between">
                <span className="ns-muted">Systems</span>
                <span className="ns-status-indicator">
                  <span className="ns-dot ns-dot-emerald" /> Operational
                </span>
              </div>
              <div className="ns-small-muted">Last scan: just now</div>
            </div>
          </div>
        </div>
        <div className="ns-small-muted">© {new Date().getFullYear()} Navatech Security (NS). All rights reserved.</div>
      </div>
    </footer>
  )
}

