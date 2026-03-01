import { personal } from '../data.js'

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-inner">
        <span className="section-label reveal">Contact</span>
        <h2 className="section-title reveal">Let's <em>Connect</em></h2>

        <div className="contact-info reveal">
          <div className="contact-links">
            <a href={`mailto:${personal.email}`} className="contact-link">
              <div className="contact-link-icon">✉️</div>
              <div className="contact-link-text">
                <div className="contact-link-label">Email</div>
                <div className="contact-link-value">{personal.email}</div>
              </div>
            </a>
            <a href={personal.linkedinUrl} className="contact-link">
              <div className="contact-link-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0a66c2">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <div className="contact-link-label">LinkedIn</div>
                <div className="contact-link-value">{personal.linkedinLabel}</div>
              </div>
            </a>
            <a href={personal.githubUrl} className="contact-link">
              <div className="contact-link-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#1e293b">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.1-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <div className="contact-link-label">GitHub</div>
                <div className="contact-link-value">{personal.githubLabel}</div>
              </div>
            </a>
            <a href={personal.resumeUrl} className="contact-link">
              <div className="contact-link-icon">📄</div>
              <div className="contact-link-text">
                <div className="contact-link-label">Resume</div>
                <div className="contact-link-value">Download PDF</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
