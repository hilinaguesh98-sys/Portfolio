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
          <h4 className="about-section__title" id="about-title">
              A bit about who I am.
          </h4>
          <p>
            I'm passionate about software development and enjoy exploring how 
            technology can be used to build useful solutions to
             real-world problems. I have a particular interest in developing modern web applications and continuously 
             improving my skills as a developer.
          </p>
          <p>
            Beyond web development, I have a good foundation in C programming,
             C++ and Object-Oriented Programming (OOP), 
             along with Data Structures and Algorithms (DSA).
              I enjoy learning new concepts, tackling challenging problems, 
              and turning ideas into practical applications.
          </p>
        </div>

        <aside aria-label="Academic snapshot" className="about-section__card">
          <p className="about-section__card-label">Technical Foundations</p>
          <div className="about-section__detail">
            <span>PROGRAMMING</span>
            <strong>C · C++</strong>
          </div>
          <div className="about-section__detail">
            <span>CORE CONCEPTS</span>
            <strong>Object-Oriented Programming</strong>
          </div>
          <div className="about-section__detail">
            <span>PROBLEM SOLVING</span>
            <strong>Data Structures & Algorithms</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default About
