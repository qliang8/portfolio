import { personal, heroRoles, heroBio, stats } from '../data.js'

export default function Hero() {
  return (
    <section id="home">
      <div className="section-inner hero-grid">

        <div className="hero">
          <div className="hero-eyebrow">
            <span className="dot"></span>
            {personal.eyebrow}
          </div>

          <h1>Hi, I'm <span className="name-accent">{personal.name}</span><br />{personal.role}</h1>

          <p className="hero-role">
            {heroRoles.map((r, i) => (
              <span key={r}>{i > 0 && ' · '}<strong>{r}</strong></span>
            ))}
          </p>

          <p className="hero-bio">{heroBio}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2h12v10H2V2z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M5 12v2M11 12v2M3 14h10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              View Projects
            </a>
            <a href={personal.resumeUrl} className="btn btn-outline" download>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v8M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Download Resume
            </a>
          </div>

          <div className="hero-stats">
            {stats.map(s => (
              <div className="stat-item" key={s.label}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="avatar-bg">
              <img src="/heroPicture.jpg" alt={personal.name} className="avatar-photo" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
