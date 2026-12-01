import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'
import './Projects.css'

function Projects() {
  return (
    <section
      aria-labelledby="projects-title"
      className="projects-section"
      id="projects"
    >
      <div className="projects-section__inner">
        <header className="projects-section__header">
          <p className="projects-section__eyebrow">Selected work</p>
          <h2 className="projects-section__title" id="projects-title">
            Featured projects.
          </h2>
          <p className="projects-section__intro">
            A selection of platforms and applications I&apos;ve worked on.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
