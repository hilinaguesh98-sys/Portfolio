function ProjectHeroImage({ project }) {
  return (
    <img
      alt={`${project.name} homepage hero screenshot`}
      className="project-hero-image"
      decoding="async"
      loading="lazy"
      src={project.heroImage}
    />
  )
}

export default ProjectHeroImage
