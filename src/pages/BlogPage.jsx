import { useState, useMemo } from 'react'
import { Search, X } from 'lucide-react'

const articleContent = {
  1: {
    title: 'Zero-Trust Architecture: The Future of Cybersecurity',
    category: 'Security',
    date: 'May 28, 2026',
    author: 'Dr. Sarah Chen',
    excerpt: 'Explore how zero-trust security models are revolutionizing enterprise protection strategies.',
    image: '🔐',
    readTime: '8 min read',
    content: `Zero-trust architecture represents a fundamental shift in how organizations approach cybersecurity. Rather than assuming that everything inside a corporate network is trustworthy, zero-trust requires verification for every access request, regardless of source.

The traditional network security model was built on the premise of "trust but verify" - once you were inside the corporate network, you had access to resources. However, with the rise of cloud computing, remote work, and sophisticated attacks, this model has proven ineffective.

Key principles of zero-trust include:
- Verify identity and devices before granting access
- Use least privilege access - grant only the minimum necessary permissions
- Monitor and validate every transaction
- Assume breach and implement strong segmentation

Organizations implementing zero-trust architectures have seen significant improvements in their security posture. The approach requires investment in identity management, endpoint protection, and continuous monitoring tools, but the reduced risk is well worth it.`,
  },
  2: {
    title: 'AI-Powered Threat Detection: Real-Time Protection',
    category: 'AI/ML',
    date: 'May 25, 2026',
    author: 'James Mitchell',
    excerpt: 'Discover how machine learning algorithms can detect threats before they impact your infrastructure.',
    image: '🤖',
    readTime: '6 min read',
    content: `Machine learning has revolutionized threat detection, enabling security teams to identify anomalies and attacks in real-time with unprecedented accuracy.

Traditional rule-based detection systems rely on known threat signatures and predefined patterns. While effective against known threats, they struggle with zero-day exploits and sophisticated attacks that deviate from expected patterns.

AI and machine learning systems learn from historical data to identify patterns associated with legitimate and malicious activities. These systems can detect:
- Unusual network traffic patterns
- Anomalous user behavior
- Novel malware variants
- Coordinated attack campaigns

Real-time threat detection powered by AI enables faster response times, reducing the dwell time of attackers in your network. Organizations using AI-powered security tools report a 50% reduction in time to detect breaches.

The key to effective AI-powered security is continuous learning and model refinement as new threats emerge.`,
  },
  3: {
    title: 'The Rise of Ransomware: What You Need to Know',
    category: 'Threats',
    date: 'May 22, 2026',
    author: 'Emma Rodriguez',
    excerpt: 'A comprehensive guide to understanding and mitigating ransomware attacks in 2026.',
    image: '⚠️',
    readTime: '10 min read',
    content: `Ransomware has become one of the most prevalent cyber threats facing organizations today. From critical infrastructure to small businesses, no organization is immune.

Ransomware works by encrypting an organization's files and demanding payment in exchange for the decryption key. Modern ransomware attacks are increasingly sophisticated, often involving:
- Initial reconnaissance to identify high-value targets
- Lateral movement through the network
- Exfiltration of sensitive data
- Double extortion tactics

Recent trends in ransomware include:
- Targeting of critical infrastructure and healthcare
- Increase in ransom demands (some reaching $100+ million)
- More sophisticated encryption algorithms
- Involvement of organized criminal groups

Protection strategies include:
- Regular backups stored offline
- Network segmentation to limit lateral movement
- Employee training and awareness
- Endpoint protection and threat detection
- Incident response planning

Organizations must adopt a multi-layered defense approach to protect against ransomware threats.`,
  },
  4: {
    title: 'Cloud Security Best Practices for Enterprise',
    category: 'Cloud',
    date: 'May 19, 2026',
    author: 'Michael Park',
    excerpt: 'Essential strategies for securing your multi-cloud infrastructure.',
    image: '☁️',
    readTime: '7 min read',
    content: `As organizations migrate to cloud infrastructure, securing cloud environments has become critical. Cloud security requires a different approach than traditional on-premises security.

Key cloud security best practices:

1. Identity and Access Management
- Implement strong authentication mechanisms
- Use multi-factor authentication for all users
- Apply principle of least privilege
- Regular access reviews and cleanup

2. Data Protection
- Encrypt data in transit and at rest
- Use cloud-native encryption services
- Implement data loss prevention (DLP)
- Regular backup and disaster recovery testing

3. Network Security
- Use virtual private clouds and network segmentation
- Implement firewalls and intrusion detection
- Monitor egress traffic for data exfiltration
- Use VPNs for remote access

4. Compliance and Governance
- Understand compliance requirements (HIPAA, PCI-DSS, etc.)
- Implement cloud access security brokers (CASBs)
- Maintain audit logs and monitoring
- Regular security assessments

Cloud security is a shared responsibility between the cloud provider and the customer. Organizations must understand their responsibilities and implement appropriate controls.`,
  },
  5: {
    title: 'Compliance Requirements in 2026: GDPR, CCPA & Beyond',
    category: 'Compliance',
    date: 'May 16, 2026',
    author: 'Lisa Thompson',
    excerpt: 'Stay compliant with the latest data protection regulations.',
    image: '📋',
    readTime: '9 min read',
    content: `Data protection regulations continue to evolve, requiring organizations to adapt their compliance strategies. The regulatory landscape in 2026 includes:

GDPR (General Data Protection Regulation)
- Applies to organizations processing EU resident data
- Heavy fines for violations (up to €20 million or 4% of revenue)
- Requires explicit consent for data processing
- Data subject rights including access, deletion, and portability

CCPA (California Consumer Privacy Act)
- Applies to organizations collecting California resident data
- Fines up to $2,500 per violation or $7,500 for intentional violations
- Consumers have rights to know, delete, and opt-out
- Expanding to CPRA (California Privacy Rights Act)

Emerging Regulations
- UK GDPR (post-Brexit requirements)
- LGPD (Brazil's data protection law)
- PDPA (Singapore's Personal Data Protection Act)
- Industry-specific regulations (healthcare, finance)

Compliance Strategies
- Conduct privacy impact assessments
- Implement data governance frameworks
- Use privacy by design principles
- Regular compliance audits
- Maintain detailed documentation

Organizations must balance innovation with compliance requirements while building customer trust through proper data protection.`,
  },
  6: {
    title: 'Incident Response Playbook: Step-by-Step Guide',
    category: 'Security',
    date: 'May 13, 2026',
    author: 'David Kim',
    excerpt: 'Learn how to respond effectively to security incidents and minimize damage.',
    image: '🚨',
    readTime: '12 min read',
    content: `A well-documented incident response playbook is essential for minimizing damage from security incidents. Organizations with mature incident response capabilities can reduce breach impact by up to 40%.

Incident Response Phases:

1. Preparation
- Establish incident response team
- Deploy security tools and monitoring
- Create incident response playbook
- Train team members
- Define escalation procedures

2. Detection and Analysis
- Identify and confirm security incident
- Gather initial information
- Assess severity and scope
- Activate incident response team
- Begin evidence collection

3. Containment
- Isolate affected systems to prevent spread
- Preserve evidence for forensics
- Short-term containment (stop immediate damage)
- Long-term containment (plan remediation)

4. Eradication
- Remove attacker access
- Patch vulnerabilities
- Restore systems from clean backups
- Verify attacker is completely removed

5. Recovery
- Restore systems to normal operation
- Monitor for signs of re-compromise
- Gradually return to business as usual
- Performance validation

6. Post-Incident Review
- Document lessons learned
- Update security controls
- Improve detection capabilities
- Update incident response procedures

Effective incident response requires planning, preparation, and regular practice through tabletop exercises and simulations.`,
  },
}

const categories = ['all', 'Security', 'AI/ML', 'Threats', 'Cloud', 'Compliance']

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArticleId, setSelectedArticleId] = useState(null)

  const articles = Object.entries(articleContent).map(([id, content]) => ({
    id: parseInt(id),
    ...content,
  }))

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory, articles])

  const selectedArticle = selectedArticleId ? articleContent[selectedArticleId] : null

  return (
    <div className="ns-container ns-pad-lg">
      {/* Header */}
      <div style={{ marginBottom: 40, textAlign: 'center', maxWidth: 800, margin: '0 auto 40px' }}>
        <h1 className="ns-heading-lg" style={{ marginBottom: 8 }}>Security Blog & News</h1>
        <p className="ns-muted">Latest insights on cybersecurity, threats, and industry trends</p>
      </div>

      {/* Search Bar */}
      <div style={{ maxWidth: 800, margin: '0 auto 32px' }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--muted)',
            }}
          />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              borderRadius: 12,
              border: '1px solid rgba(0,255,255,0.2)',
              background: 'rgba(0,255,255,0.05)',
              color: 'var(--text)',
              fontSize: 14,
            }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ maxWidth: 800, margin: '0 auto 32px' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                border: selectedCategory === cat ? '1px solid var(--cyan)' : '1px solid rgba(255,255,255,0.1)',
                background: selectedCategory === cat ? 'rgba(0,255,255,0.15)' : 'transparent',
                color: selectedCategory === cat ? 'var(--cyan)' : 'var(--muted)',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 500,
                transition: 'all 200ms ease',
              }}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}
      >
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <article
              key={article.id}
              className="ns-card"
              onClick={() => setSelectedArticleId(article.id)}
              style={{
                padding: 20,
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 0 36px rgba(0,255,255,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = ''
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{article.image}</div>

              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  marginBottom: 12,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    padding: '4px 8px',
                    borderRadius: 6,
                    background: 'rgba(0,255,255,0.1)',
                    color: 'var(--cyan)',
                    fontWeight: 500,
                  }}
                >
                  {article.category}
                </span>
                <span className="ns-muted" style={{ fontSize: 11 }}>
                  {article.readTime}
                </span>
              </div>

              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>
                {article.title}
              </h3>

              <p className="ns-muted" style={{ fontSize: 13, marginBottom: 12, lineHeight: 1.6 }}>
                {article.excerpt}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 12,
                  borderTop: '1px solid rgba(0,255,255,0.1)',
                }}
              >
                <div className="ns-muted" style={{ fontSize: 11 }}>
                  <div>{article.author}</div>
                  <div>{article.date}</div>
                </div>
                <span style={{ color: 'var(--cyan)', fontSize: 12, fontWeight: 600 }}>Read →</span>
              </div>
            </article>
          ))
        ) : (
          <div
            style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: 40,
              color: 'var(--muted)',
            }}
          >
            <p>No articles found matching your search.</p>
          </div>
        )}
      </div>

      {/* Newsletter Section */}
      <div style={{ maxWidth: 600, margin: '60px auto 0', textAlign: 'center' }}>
        <div className="ns-card" style={{ padding: 32, background: 'rgba(0,255,255,0.05)', borderLeft: '3px solid var(--cyan)' }}>
          <h3 style={{ marginBottom: 12 }}>Subscribe to Our Newsletter</h3>
          <p className="ns-muted" style={{ marginBottom: 16, fontSize: 13 }}>
            Get the latest security insights delivered to your inbox weekly.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                padding: 10,
                borderRadius: 8,
                border: '1px solid rgba(0,255,255,0.2)',
                background: 'rgba(255,255,255,0.02)',
                color: 'var(--text)',
                fontSize: 13,
              }}
            />
            <button className="ns-button ns-btn" style={{ padding: '10px 20px', fontSize: 13 }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 16,
            overflow: 'auto',
          }}
          onClick={() => setSelectedArticleId(null)}
        >
          <div
            className="ns-card"
            style={{
              maxWidth: 800,
              width: '100%',
              padding: 32,
              maxHeight: '90vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedArticleId(null)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'none',
                border: 'none',
                color: 'var(--muted)',
                cursor: 'pointer',
                fontSize: 24,
              }}
            >
              <X size={24} />
            </button>

            {/* Article Header */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>{selectedArticle.image}</div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: 12,
                    padding: '6px 10px',
                    borderRadius: 6,
                    background: 'rgba(0,255,255,0.15)',
                    color: 'var(--cyan)',
                    fontWeight: 600,
                  }}
                >
                  {selectedArticle.category}
                </span>
                <span className="ns-muted" style={{ fontSize: 12 }}>
                  {selectedArticle.readTime}
                </span>
              </div>

              <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12, lineHeight: 1.3 }}>
                {selectedArticle.title}
              </h1>

              <div
                style={{
                  display: 'flex',
                  gap: 16,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(0,255,255,0.1)',
                  color: 'var(--muted)',
                  fontSize: 13,
                }}
              >
                <span>{selectedArticle.author}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
              </div>
            </div>

            {/* Article Content */}
            <div
              style={{
                fontSize: 14,
                lineHeight: 1.8,
                color: 'var(--text)',
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
              }}
            >
              {selectedArticle.content}
            </div>

            {/* Close Button at Bottom */}
            <button
              onClick={() => setSelectedArticleId(null)}
              className="ns-button secondary ns-btn"
              style={{ marginTop: 24, width: '100%', padding: '12px 16px' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

