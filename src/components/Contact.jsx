import { personal } from '../data.js'

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="M2 7l10 7 10-7"/>
  </svg>
)

const ResumeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9" x2="8" y2="9"/>
  </svg>
)

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-inner">
        <span className="section-label reveal">Contact</span>
        <h2 className="section-title reveal">Let's <em>Connect</em></h2>
        <p className="section-desc reveal">
          Open to QA / SDET roles. Feel free to reach out through any channel below.
        </p>

        <div className="contact-grid reveal">
          <a href={`mailto:${personal.email}`} className="contact-card">
            <div className="contact-card-icon"><EmailIcon /></div>
            <div className="contact-card-body">
              <div className="contact-card-label">Email</div>
              <div className="contact-card-value">{personal.email}</div>
            </div>
          </a>

          <a href={personal.linkedinUrl} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-card-icon"><LinkedInIcon /></div>
            <div className="contact-card-body">
              <div className="contact-card-label">LinkedIn</div>
              <div className="contact-card-value">{personal.linkedinLabel}</div>
            </div>
          </a>

          <a href={personal.githubUrl} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-card-icon"><GitHubIcon /></div>
            <div className="contact-card-body">
              <div className="contact-card-label">GitHub</div>
              <div className="contact-card-value">{personal.githubLabel}</div>
            </div>
          </a>

          <a href={personal.resumeUrl} className="contact-card" download>
            <div className="contact-card-icon"><ResumeIcon /></div>
            <div className="contact-card-body">
              <div className="contact-card-label">Resume</div>
              <div className="contact-card-value">Download PDF</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
