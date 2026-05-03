import { aboutBio, aboutHighlights } from '../data.js'

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <span className="section-label reveal">About Me</span>
        <h2 className="section-title reveal">Quality isn't an act —<br />it's a <em>habit</em></h2>

        <div className="about-grid">

          <div className="about-left reveal">
            {aboutBio.map((para, i) => (
              <p key={i} className="about-para">{para}</p>
            ))}
          </div>

          <div className="about-right reveal">
            <div className="about-highlights">
              {aboutHighlights.map(h => (
                <div className="highlight-card" key={h.label}>
                  <span className="highlight-num">{h.num}</span>
                  <span className="highlight-label">{h.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
