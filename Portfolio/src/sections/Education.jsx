import './Education.css'

const coursework = [
  'C Programming',
  'Object-Oriented Programming with C++',
]

function Education() {
  return (
    <section
      aria-labelledby="education-title"
      className="education-section"
      id="education"
    >
      <div className="education-section__inner">
        <header className="education-section__header">
          <p className="education-section__eyebrow">Education</p>
          <h2 className="education-section__title" id="education-title">
            Learning the fundamentals.
          </h2>
          <p className="education-section__intro">
            Building a strong computer science foundation through university
            study and continued practice.
          </p>
        </header>

        <ol aria-label="Education history" className="education-timeline">
          <li className="education-timeline__item">
            <div className="education-timeline__marker" aria-hidden="true">
              <span />
            </div>
            <article className="education-card">
              <div className="education-card__top">
                <div>
                  <p className="education-card__eyebrow">University studies</p>
                  <h3>Computer Science and Engineering</h3>
                  <p className="education-card__year">Third-year student</p>
                </div>
                <div aria-label="CGPA 3.85" className="education-card__score">
                  <span>CGPA</span>
                  <strong>3.85</strong>
                </div>
              </div>

              <div className="education-card__coursework">
                <h4>Relevant coursework</h4>
                <ul>
                  {coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </section>
  )
}

export default Education
