import { personal, heroBio, heroRoles } from '../data.js'

export default function Hero() {
  return (
    <section id="home">
      <div className="section-inner hero-grid">

        <div className="hero">
          <div className="hero-eyebrow">
            <span className="dot"></span>
            {personal.eyebrow}
          </div>

          <h1>Hi, I'm <em className="name-accent">{personal.name}</em><br />{personal.role}</h1>

          <p className="hero-sub">{heroBio}</p>

          <div className="hero-roles">
            {heroRoles.map((r) => (
              <span key={r} className="hero-role-tag">{r}</span>
            ))}
          </div>

          <div className="hero-btns">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href={personal.resumeUrl} className="btn btn-secondary" download>Download Resume</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-ring">
            <img src="/heroPicture.jpg" alt={personal.name} className="avatar-photo" />
          </div>
        </div>

      </div>
    </section>
  )
}
