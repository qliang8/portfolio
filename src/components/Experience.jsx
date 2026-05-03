import { experience, education } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-inner">
        <span className="section-label reveal">Experience</span>
        <h2 className="section-title reveal">Where I've <em>Worked</em></h2>

        <div className="exp-layout">
          <div className="exp-main">
            <div className="exp-timeline">
              {experience.map(job => (
                <div className="exp-entry reveal" key={job.company}>
                  <div className="exp-marker">
                    <div className="exp-dot"></div>
                    <div className="exp-line"></div>
                  </div>

                  <div className="exp-content">
                    <div className="exp-header">
                      <div className="exp-header-left">
                        <div className="exp-company">{job.company}</div>
                        <div className="exp-subtitle">{job.subtitle}</div>
                      </div>
                      <div className="exp-header-right">
                        <div className="exp-role">{job.role}</div>
                        <div className="exp-period">{job.period}</div>
                        <div className="exp-location">{job.location}</div>
                      </div>
                    </div>

                    {job.scope && (
                      <p className="exp-scope">{job.scope}</p>
                    )}

                    <ul className="exp-bullets">
                      {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="exp-sidebar reveal">
            <div className="exp-edu-label">Education</div>
            <div className="exp-edu-cards">
              {education.map(ed => (
                <div className="edu-card" key={ed.school}>
                  <div className="edu-school">{ed.school}</div>
                  <div className="edu-degree">{ed.degree}</div>
                  <div className="edu-meta">{ed.location} · {ed.period}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
