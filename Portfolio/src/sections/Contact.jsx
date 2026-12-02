import siteConfig from '../data/siteConfig.js'
import './Contact.css'

function Contact() {
  const { email, github, linkedin, cv } = siteConfig.links

  return (
    <section
      aria-labelledby="contact-title"
      className="contact-section"
      id="contact"
    >
      <div className="contact-section__inner">
        <header className="contact-section__header">
          <p className="contact-section__eyebrow">Contact</p>
          <h2 className="contact-section__title" id="contact-title">
            Let&apos;s connect.
          </h2>
          <p className="contact-section__intro">
            Have a question or want to work together? Reach out through the
            links below.
          </p>

          <ul aria-label="Contact links" className="contact-links">
            <li>
              <span>Email</span>
              {email ? (
                <a href={`mailto:${email}`}>{email}</a>
              ) : (
                <span className="contact-links__placeholder">
                  Professional email to be added
                </span>
              )}
            </li>
            <li>
              <span>GitHub</span>
              {github ? (
                <a href={github} rel="noreferrer" target="_blank">
                  Visit GitHub profile
                </a>
              ) : (
                <span className="contact-links__placeholder">
                  GitHub profile to be added
                </span>
              )}
            </li>
            <li>
              <span>LinkedIn</span>
              {linkedin ? (
                <a href={linkedin} rel="noreferrer" target="_blank">
                  Visit LinkedIn profile
                </a>
              ) : (
                <span className="contact-links__placeholder">
                  LinkedIn profile to be added
                </span>
              )}
            </li>
          </ul>

          {cv ? (
            <a className="contact-cv-button" download href={cv}>
              Download CV
            </a>
          ) : null}
        </header>
      </div>
    </section>
  )
}

export default Contact
