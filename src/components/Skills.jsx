import { skillCategories } from '../data.js'

const categoryIcons = [
  <svg key="lang" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <polyline points="4,5 1,8 4,11"/><polyline points="12,5 15,8 12,11"/><line x1="9" y1="2" x2="7" y2="14"/>
  </svg>,
  <svg key="mobile" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/>
    <rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/>
  </svg>,
  <svg key="api" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6"/><line x1="8" y1="5" x2="8" y2="8"/><line x1="8" y1="8" x2="11" y2="10"/>
  </svg>,
  <svg key="devops" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="14" height="9" rx="2"/><line x1="5" y1="15" x2="11" y2="15"/><line x1="8" y1="12" x2="8" y2="15"/>
  </svg>,
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-inner">
        <span className="section-label reveal">Technical Skills</span>
        <h2 className="section-title reveal">What I <em>Work With</em></h2>

        <div className="skills-legend reveal">
          <div className="legend-item">
            <div className="legend-dot legend-core"></div>
            Core skills
          </div>
          <div className="legend-item">
            <div className="legend-dot legend-familiar"></div>
            Familiar with
          </div>
        </div>

        <div className="skills-grid reveal">
          {skillCategories.map((cat, idx) => (
            <div className="skill-card" key={cat.name}>
              <div className="skill-card-header">
                <div className="skill-icon">{categoryIcons[idx]}</div>
                <div>
                  <div className="skill-card-title">{cat.name}</div>
                  <div className="skill-card-sub">{cat.subtitle}</div>
                </div>
              </div>
              <div className="skill-tag-list">
                {cat.tags.map(t => (
                  <div className={`skill-tag skill-tag--${t.level}`} key={t.name}>
                    <span>{t.name}</span>
                    {t.tip && <div className="skill-tag-tip">{t.tip}</div>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
