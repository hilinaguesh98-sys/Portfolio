function SkillCard({ skill }) {
  return (
    <li className="skill-card">
      <span
        aria-hidden="true"
        className={`skill-card__icon skill-card__icon--${skill.color}`}
      >
        {skill.mark}
      </span>
      <span className="skill-card__name">{skill.name}</span>
    </li>
  )
}

export default SkillCard
