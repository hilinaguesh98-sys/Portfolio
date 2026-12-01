import './About.css'

function About() {
  return (
    <section
      aria-labelledby="about-title"
      className="about-section"
      id="about"
    >
      <div className="about-section__inner">
        <div className="about-section__copy">
          <p className="about-section__eyebrow">A little about me</p>
          <h2 className="about-section__title" id="about-title">
            Curious by nature,
            <span>focused on building.</span>
          </h2>
          <p>
            I&apos;m a third-year Computer Science and Engineering student with
            a strong interest in building modern web applications and using
            technology to solve real-world problems.
          </p>
          <p>
            At university, I&apos;ve studied C programming and Object-Oriented
            Programming with C++. Alongside my coursework, I&apos;ve also
            developed practical full-stack web development skills. I&apos;m
            continuing to strengthen my foundations while growing as a
            developer.
          </p>
        </div>

        <aside aria-label="Academic snapshot" className="about-section__card">
          <p className="about-section__card-label">Academic snapshot</p>
          <div className="about-section__cgpa">
            <span>CGPA</span>
            <strong>3.85</strong>
          </div>
          <div className="about-section__detail">
            <span>Program</span>
            <strong>Computer Science and Engineering</strong>
          </div>
          <div className="about-section__detail">
            <span>Year</span>
            <strong>Third-year student</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default About
