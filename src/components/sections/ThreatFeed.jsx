import { useMemo, useRef } from 'react'
import '../../styles/ThreatFeed.css'



export default function ThreatFeed() {
  const feedRef = useRef(null)


  const rows = useMemo(
    () =>
      [
        {
          id: 'T-1042',
          time: '2026-05-31 10:22:14',
          status: 'BLOCKED',
          latency: '12 ms',
          ai: 'Behavior model flagged lateral movement attempt.',
        },
        {
          id: 'T-1089',
          time: '2026-05-31 10:22:08',
          status: 'CONTAINED',
          latency: '17 ms',
          ai: 'Anomaly correlation matched known intrusion pattern.',
        },
        {
          id: 'T-1133',
          time: '2026-05-31 10:21:52',
          status: 'BLOCKED',
          latency: '9 ms',
          ai: 'Quarantine applied after credential abuse signals.',
        },
        {
          id: 'T-1181',
          time: '2026-05-31 10:21:31',
          status: 'ACTIVE',
          latency: '23 ms',
          ai: 'Ongoing scan; applying adaptive trust segmentation.',
        },
      ],
    []
  )

  // auto-scroll disabled: manual scrolling only

  return (
    <section className="ns-section" aria-label="Threat Feed">
      <h2>Threat Monitoring Console</h2>
      <p className="sub">Cyber terminal stream with scanning line and AI analysis.</p>

      <div className="ns-terminal ns-reveal" ref={feedRef}>
        <div className="ns-scan-line" />

        <div className="ns-terminal-header">
          <div className="ns-terminal-title">NS / Threat Feed</div>
          <div className="ns-active">
            <span className="blink" /> ACTIVE
          </div>
        </div>

        <div className="ns-feed" aria-label="Threat feed list">
          {rows.map((r) => (
            <div key={r.id} className="ns-feed-row">
              <div>
                <div className="ns-term-key">Threat ID</div>
                <div className="ns-term-val">{r.id}</div>
              </div>

              <div>
                <div className="ns-term-key">Detection Time</div>
                <div className="ns-term-val ns-col-hide-sm">{r.time}</div>
              </div>

              <div>
                <div className="ns-term-key">Status</div>
                <div className="ns-term-val">{r.status}</div>
              </div>

              <div className="ns-col-hide-sm">
                <div className="ns-term-key">Latency</div>
                <div className="ns-term-val">{r.latency}</div>
              </div>

              <div>
                <div className="ns-term-key">AI Analysis</div>
                <div className="ns-analysis">{r.ai}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

