import ProjectImagePlaceholder from './ProjectImagePlaceholder.jsx'

function ProjectCard({ project, onViewDetails }) {
  return (
    <article aria-labelledby={`${project.slug}-title`} className="project-card">
      <ProjectImagePlaceholder projectName={project.name} />

      <div className="project-card__content">
        <header className="project-card__header">
          <h3 id={`${project.slug}-title`}>{project.name}</h3>
          <p>{project.description}</p>
        </header>

        {project.technologies.length > 0 && (
          <ul
            aria-label={`${project.name} technologies`}
            className="project-card__technologies"
          >
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        <div className="project-card__actions">
            <button
              className="project-card__details-button"
              onClick={() => onViewDetails(project)}
              type="button"
            >
              View Details
            </button>

          <div aria-label={`${project.name} project links`} className="project-card__links">
            <button
              disabled
              title="GitHub link not provided"
              type="button"
            >
              GitHub
            </button>
            <button
              disabled
              title="Live demo link not provided"
              type="button"
            >
              Live Demo
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
