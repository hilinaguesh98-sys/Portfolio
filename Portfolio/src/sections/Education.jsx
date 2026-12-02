import './Education.css'

function Education() {
  return (
    <section
      aria-labelledby="education-title"
      className="education-section"
      id="education"
    >
      <div className="education-section__inner">
        <header className="education-section__header">
          <p className="education-section__eyebrow">Education &amp; Training</p>
          <h2 className="education-section__title" id="education-title">
            Building knowledge through learning and practice.
          </h2>
          <p className="education-section__intro">
            A combination of academic foundations and practical software
            development training, with a focus on building real-world
            applications.
          </p>
        </header>

        <ol aria-label="Education history" className="education-timeline">
          <li className="education-timeline__item">
            <div className="education-timeline__marker" aria-hidden="true">
              <span />
            </div>
            <article className="education-card">
              <p className="education-card__eyebrow">01 — IBT College</p>
              <h3>Full-Stack Software Development Trainee</h3>
              <p className="education-card__description">
                Practical training focused on full-stack software development,
                building web applications, and developing frontend and backend
                skills.
              </p>
            </article>
          </li>
          <li className="education-timeline__item">
            <div className="education-timeline__marker" aria-hidden="true">
              <span />
            </div>
            <article className="education-card">
              <p className="education-card__eyebrow">
                02 — Computer Science and Engineering
              </p>
              <h3>University Studies</h3>
              <p className="education-card__description">
                Developing a foundation in computer science, programming,
                problem-solving, and software engineering.
              </p>
            </article>
          </li>
        </ol>
      </div>
    </section>
  )
}

export default Education
