import { experience, education } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-inner">
        <span className="section-label reveal">Experience</span>
        <h2 className="section-title reveal">Where I've <em>Worked</em></h2>

        <div className="exp-layout">

          <div className="exp-work">
            {experience.map(job => (
              <div className="exp-card reveal" key={job.company}>
                <div className="exp-card-header">
                  <div>
                    <div className="exp-company">{job.company}</div>
                    <div className="exp-subtitle">{job.subtitle}</div>
                  </div>
                  <div className="exp-meta">
                    <div className="exp-role">{job.role}</div>
                    <div className="exp-period">{job.period} · {job.location}</div>
                  </div>
                </div>
                <ul className="exp-bullets">
                  {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="exp-edu">
            <div className="exp-edu-label">Education</div>
            {education.map(ed => (
              <div className="exp-edu-card reveal" key={ed.school}>
                <div className="exp-edu-school">{ed.school}</div>
                <div className="exp-edu-location">{ed.location}</div>
                <div className="exp-edu-degree">{ed.degree}</div>
                <div className="exp-edu-period">{ed.period}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
