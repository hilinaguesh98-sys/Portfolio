import { useState } from 'react'
import siteConfig from '../data/siteConfig.js'
import './Contact.css'

function Contact() {
  const [feedback, setFeedback] = useState(null)
  const { email, github, linkedin, cv } = siteConfig.links

  function handleSubmit(event) {
    event.preventDefault()
    setFeedback({
      type: 'success',
      message:
        'Your details are valid. This form is not connected to a sending service, so your message was not sent.',
    })
  }

  function handleInvalid() {
    setFeedback({
      type: 'error',
      message: 'Please correct the highlighted fields before continuing.',
    })
  }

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
            Have a question or want to work together? Find my contact links
            below or leave a message.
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
          ) : (
            <button
              className="contact-cv-button"
              disabled
              title="CV PDF placeholder: add its path in siteConfig.js"
              type="button"
            >
              Download CV
              <span>CV PDF not added yet</span>
            </button>
          )}
        </header>

        <div className="contact-form-card">
          <h3>Send a message</h3>
          <p className="contact-form-card__note">
            This form validates your details locally. It does not send messages.
          </p>
          <form
            className="contact-form"
            onInvalidCapture={handleInvalid}
            onSubmit={handleSubmit}
          >
            <div className="contact-form__field">
              <label htmlFor="contact-name">Name</label>
              <input
                autoComplete="name"
                id="contact-name"
                maxLength={100}
                minLength={2}
                name="name"
                onInput={() => setFeedback(null)}
                placeholder="Your name"
                required
              />
            </div>

            <div className="contact-form__field">
              <label htmlFor="contact-email">Email</label>
              <input
                autoComplete="email"
                id="contact-email"
                maxLength={254}
                name="email"
                onInput={() => setFeedback(null)}
                placeholder="you@example.com"
                required
                type="email"
              />
            </div>

            <div className="contact-form__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                maxLength={3000}
                minLength={10}
                name="message"
                onInput={() => setFeedback(null)}
                placeholder="How can I help?"
                required
                rows={5}
              />
            </div>

            <button className="contact-form__submit" type="submit">
              Validate message
            </button>

            {feedback && (
              <p
                className={`contact-form__feedback contact-form__feedback--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
