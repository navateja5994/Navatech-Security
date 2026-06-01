import '../../styles/Services.css'



const services = [
  {
    title: 'Cloud Security',
    icon: '☁️',
    desc: 'Policy-based protection for cloud workloads and identity surfaces.',
  },
  {
    title: 'AI Threat Detection',
    icon: '🛡️',
    desc: 'Adaptive detection with streaming correlations and real-time alerting.',
  },
  {
    title: 'Endpoint Protection',
    icon: '🧠',
    desc: 'Behavior modeling and quarantine workflows for modern endpoint fleets.',
  },
  {
    title: 'Blockchain Security',
    icon: '⛓️',
    desc: 'Tamper-evident telemetry and smart-contract risk scoring.',
  },
]

export default function Services() {
  return (
    <section className="ns-section" id="services" aria-label="Services">
      <h2>Defense Modules</h2>
      <p className="sub">Neon-glow services built for hostile environments.</p>

      <div className="ns-services">
        {services.map((s) => (
          <div key={s.title} className="ns-service-card ns-card ns-reveal">
            <div className="ns-service-top">
              <div className="ns-service-icon">{s.icon}</div>
              <div>
                <h3>{s.title}</h3>
              </div>
            </div>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

