import SkillCard from '../components/SkillCard.jsx'
import skillCategories from '../data/skills.js'
import './Skills.css'

function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      className="skills-section"
      id="skills"
    >
      <div className="skills-section__inner">
        <header className="skills-section__header">
          <p className="skills-section__eyebrow">Technical skills</p>
          <h2 className="skills-section__title" id="skills-title">
            Tools I work with.
          </h2>
          <p className="skills-section__intro">
            A growing toolkit across programming, frontend, and backend
            development.
          </p>
        </header>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skills-category" key={category.title}>
              <header className="skills-category__header">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </header>
              <ul aria-label={`${category.title} skills`} className="skills-list">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
