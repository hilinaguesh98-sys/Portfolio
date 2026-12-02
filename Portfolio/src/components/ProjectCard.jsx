import ProjectHeroImage from './ProjectHeroImage.jsx'

function ProjectCard({ project, onViewDetails }) {
  return (
    <article aria-labelledby={`${project.slug}-title`} className="project-card">
      <ProjectHeroImage project={project} />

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

          <div
            aria-label={`${project.name} project links`}
            className="project-card__links"
          >
            <a href={project.githubUrl} rel="noreferrer" target="_blank">
              GitHub
            </a>
            <a href={project.liveDemoUrl} rel="noreferrer" target="_blank">
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
