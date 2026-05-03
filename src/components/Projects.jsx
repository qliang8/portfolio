import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-inner">
        <span className="section-label reveal">Projects</span>
        <h2 className="section-title reveal">Frameworks I've <em>Built</em></h2>

        <div className="projects-grid">
          {projects.map(p => (
            <div className="proj-card reveal" key={p.title}>
              <div className="proj-type">
                <div className="proj-type-badge">
                  <div className="proj-type-dot"></div>
                  {p.type}
                </div>
              </div>

              <p className="proj-title"><strong>{p.title}</strong></p>

              <div className="proj-metrics">
                {p.metrics.map((m, i) => (
                  <span key={m}>
                    {i > 0 && <span className="proj-metric-sep">·</span>}
                    <span className="proj-metric-num">{m}</span>
                  </span>
                ))}
              </div>

              <ul className="proj-bullets">
                {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>

              <div className="proj-stack">
                {p.tags.map(t => (
                  <span className={`proj-tag proj-tag--${t.level}`} key={t.name}>{t.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
