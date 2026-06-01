import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError('All fields are required')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email')
      return
    }

    setLoading(true)

    // Simulate submission
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setLoading(false)

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    }, 1500)
  }

  return (
    <div className="ns-container ns-pad-lg">
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <h1 className="ns-heading-lg" style={{ marginBottom: 8 }}>Get in Touch</h1>
          <p className="ns-muted">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 32, marginBottom: 40 }}>
          {/* Contact Info */}
          <div>
            <h3 style={{ marginBottom: 16 }}>Contact Information</h3>
            <div style={{ display: 'grid', gap: 16 }}>
              <div>
                <div className="ns-muted" style={{ fontSize: 12, marginBottom: 4 }}>Email</div>
                <div><a href="mailto:support@navatech.com" style={{ color: 'var(--cyan)', textDecoration: 'none' }}>support@navatech.com</a></div>
              </div>
              <div>
                <div className="ns-muted" style={{ fontSize: 12, marginBottom: 4 }}>Phone</div>
                <div><a href="tel:+1234567890" style={{ color: 'var(--cyan)', textDecoration: 'none' }}>+1 (234) 567-890</a></div>
              </div>
              <div>
                <div className="ns-muted" style={{ fontSize: 12, marginBottom: 4 }}>Address</div>
                <div style={{ lineHeight: 1.6 }}>
                  Navatech Security<br />
                  123 Cyber Avenue<br />
                  San Francisco, CA 94105<br />
                  United States
                </div>
              </div>
              <div>
                <div className="ns-muted" style={{ fontSize: 12, marginBottom: 4 }}>Business Hours</div>
                <div style={{ lineHeight: 1.6 }}>
                  Mon - Fri: 9:00 AM - 6:00 PM<br />
                  Sat - Sun: Closed<br />
                  <span className="ns-muted" style={{ fontSize: 11 }}>EST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="ns-card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 20 }}>Send us a Message</h3>

            {submitted && (
              <div style={{
                padding: 12,
                marginBottom: 16,
                background: 'rgba(0,255,0,0.1)',
                border: '1px solid rgba(0,255,0,0.3)',
                borderRadius: 8,
                color: '#00ff00',
                fontSize: 13,
              }}>
                ✓ Message sent successfully! We'll get back to you soon.
              </div>
            )}

            {error && (
              <div style={{
                padding: 12,
                marginBottom: 16,
                background: 'rgba(255,123,123,0.1)',
                border: '1px solid rgba(255,123,123,0.3)',
                borderRadius: 8,
                color: '#ff7b7b',
                fontSize: 13,
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
              <label style={{ display: 'block' }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Name</div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  style={{
                    width: '100%',
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.02)',
                    color: 'var(--text)',
                    fontSize: 13,
                  }}
                />
              </label>

              <label style={{ display: 'block' }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Email</div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={{
                    width: '100%',
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.02)',
                    color: 'var(--text)',
                    fontSize: 13,
                  }}
                />
              </label>

              <label style={{ display: 'block' }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Subject</div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  style={{
                    width: '100%',
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.02)',
                    color: 'var(--text)',
                    fontSize: 13,
                  }}
                />
              </label>

              <label style={{ display: 'block' }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Message</div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more..."
                  rows={5}
                  style={{
                    width: '100%',
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.02)',
                    color: 'var(--text)',
                    fontSize: 13,
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="ns-button ns-btn"
                style={{ padding: '12px 24px', width: '100%' }}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: 40 }}>
          <h2 className="ns-heading-lg" style={{ marginBottom: 20 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'grid', gap: 16 }}>
            {[
              { q: 'How long does it take to get a response?', a: 'We typically respond to inquiries within 24 hours during business days.' },
              { q: 'Do you offer 24/7 support?', a: 'Our support team is available Monday-Friday, 9 AM - 6 PM EST. Premium customers get 24/7 support.' },
              { q: 'Can I schedule a demo?', a: 'Yes! Select "Schedule Demo" as your subject and provide your preferred times.' },
              { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, bank transfers, and ACH payments.' },
            ].map((item, i) => (
              <div key={i} className="ns-card" style={{ padding: 16 }}>
                <div style={{ fontWeight: 'bold', marginBottom: 8, color: 'var(--cyan)' }}>{item.q}</div>
                <div className="ns-muted" style={{ fontSize: 13 }}>{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

