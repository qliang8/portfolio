import { projects } from '../data.js'

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-inner">
        <span className="section-label reveal">Projects</span>
        <h2 className="section-title reveal">Frameworks I've <em>Built</em></h2>
        <p className="section-desc reveal">
          A selection of test automation projects, frameworks, and quality engineering
          work — click the links to explore the code.
        </p>

        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card reveal" key={p.title}>
              <div className="project-top">
                <div className="project-icon">{p.icon}</div>
                <div className="project-links">
                  <a href={p.githubUrl} className="proj-link" title="GitHub">
                    <GithubIcon />
                  </a>
                </div>
              </div>
              <div className="project-body">
                <div className="project-title">{p.title}</div>
                <p className="project-desc">{p.desc}</p>
              </div>
              <div className="project-footer">
                <div className="project-tags">
                  {p.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
