function ProjectImagePlaceholder({ projectName }) {
  return (
    <div
      aria-label={`${projectName} project image placeholder`}
      className="project-image-placeholder"
      role="img"
    >
      <svg
        aria-hidden="true"
        className="project-image-placeholder__icon"
        fill="none"
        viewBox="0 0 32 32"
      >
        <rect
          height="21"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
          width="26"
          x="3"
          y="5.5"
        />
        <circle
          cx="11"
          cy="12.5"
          r="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="m5 23 7-7 4 4 4-5 7 8"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
      <span>Project image placeholder</span>
    </div>
  )
}

export default ProjectImagePlaceholder
