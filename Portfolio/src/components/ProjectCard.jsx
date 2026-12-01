function ProjectCard({ project }) {
  return (
    <article aria-labelledby={`${project.slug}-title`} className="project-card">
      <div
        aria-label={`${project.name} project preview placeholder`}
        className="project-card__media"
        role="img"
      >
        <svg
          aria-hidden="true"
          className="project-card__placeholder-icon"
          fill="none"
          viewBox="0 0 32 32"
        >
          <rect height="21" rx="3" stroke="currentColor" strokeWidth="1.5" width="26" x="3" y="5.5" />
          <circle cx="11" cy="12.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="m5 23 7-7 4 4 4-5 7 8" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
        <span>Project preview placeholder</span>
      </div>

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
          <details className="project-card__details">
            <summary>
              <span className="project-card__details-open">View Details</span>
              <span className="project-card__details-close">Hide Details</span>
            </summary>
            <div className="project-card__details-content">
              <p>{project.details}</p>
              {project.technologies.length > 0 && (
                <p>Confirmed technology: {project.technologies.join(', ')}</p>
              )}
            </div>
          </details>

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
