import { useEffect, useRef } from 'react'
import ProjectImagePlaceholder from './ProjectImagePlaceholder.jsx'

function ProjectDetailModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  function closeOnBackdropClick(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close()
    }
  }

  function closeOnCancel(event) {
    event.preventDefault()
    dialogRef.current?.close()
  }

  function closeOnEscape(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      dialogRef.current?.close()
    }
  }

  return (
    <dialog
      aria-labelledby={`${project.slug}-detail-title`}
      aria-modal="true"
      className="project-detail-modal"
      onClick={closeOnBackdropClick}
      onCancel={closeOnCancel}
      onClose={onClose}
      onKeyDown={closeOnEscape}
      ref={dialogRef}
    >
      <div className="project-detail-modal__content">
        <header className="project-detail-modal__header">
          <div>
            <p className="project-detail-modal__eyebrow">Project details</p>
            <h2 id={`${project.slug}-detail-title`}>{project.name}</h2>
          </div>
          <button
            aria-label={`Close ${project.name} details`}
            autoFocus
            className="project-detail-modal__close"
            onClick={() => dialogRef.current.close()}
            type="button"
          >
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </header>

        <ProjectImagePlaceholder projectName={project.name} />

        <div className="project-detail-modal__body">
          <section aria-labelledby={`${project.slug}-about-title`}>
            <h3 id={`${project.slug}-about-title`}>About this project</h3>
            <p>{project.details}</p>
          </section>

          <section aria-labelledby={`${project.slug}-purpose-title`}>
            <h3 id={`${project.slug}-purpose-title`}>Main purpose</h3>
            <p>{project.purpose}</p>
          </section>

          {project.technologies.length > 0 && (
            <section aria-labelledby={`${project.slug}-stack-title`}>
              <h3 id={`${project.slug}-stack-title`}>Technology stack</h3>
              <ul className="project-detail-modal__technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div
          aria-label={`${project.name} project links`}
          className="project-detail-modal__links"
        >
          <button
            aria-label="GitHub repository link not provided"
            disabled
            type="button"
          >
            GitHub repository
            <span>Link not provided</span>
          </button>
          <button
            aria-label="Live demo link not provided"
            disabled
            type="button"
          >
            Live demo
            <span>Link not provided</span>
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default ProjectDetailModal
