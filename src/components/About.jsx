import { aboutBio, tools, proficiencies, skills } from '../data.js'

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <span className="section-label reveal">About Me</span>
        <h2 className="section-title reveal">Quality is not an act,<br />it's a <em>habit</em></h2>
        <p className="section-desc reveal">
          I specialize in building scalable, maintainable test automation frameworks
          and integrating quality processes into every stage of the SDLC.
        </p>

        <div className="about-grid">
          <div className="about-text reveal">
            {aboutBio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="tools-strip">
              {tools.map(t => <span className="tool-chip" key={t}>{t}</span>)}
            </div>

            <div className="prof-list" style={{ marginTop: '2rem' }}>
              {proficiencies.map(p => (
                <div className="prof-item reveal" key={p.name}>
                  <div className="prof-head">
                    <span className="prof-name">{p.name}</span>
                    <span className="prof-pct">{p.pct}%</span>
                  </div>
                  <div className="prof-bar">
                    <div className="prof-fill" data-pct={p.pct}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-grid reveal">
            {skills.map(s => (
              <div className="skill-card" key={s.title}>
                <div className="skill-card-icon">{s.icon}</div>
                <div className="skill-card-title">{s.title}</div>
                <div className="skill-card-tags">
                  {s.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
