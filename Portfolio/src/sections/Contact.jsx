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
                <a href={`mailto:${email}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3.5 6.5h17v11h-17z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <span>{email}</span>
                </a>
              ) : (
                <span className="contact-links__placeholder">
                  Professional email to be added
                </span>
              )}
            </li>
            <li>
              <span>GitHub</span>
              {github ? (
                <a
                  aria-label="GitHub profile"
                  href={github}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.56 2.45 3.84 1.74.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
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
                <a
                  aria-label="LinkedIn profile"
                  href={linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5.2 3.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM3.7 9h3v11h-3V9Zm5 0h2.9v1.5h.1c.4-.8 1.4-1.8 2.9-1.8 3.1 0 3.7 2 3.7 4.6V20h-3v-5.9c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3V9Z" />
                  </svg>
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
