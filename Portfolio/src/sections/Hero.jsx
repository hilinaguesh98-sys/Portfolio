import profilePicture from '../assets/pp.jpg'
import siteConfig from '../data/siteConfig.js'
import './Hero.css'

function Hero() {
  const { github, linkedin } = siteConfig.links

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    const visual = event.currentTarget

    visual.style.setProperty('--tilt-x', `${-y * 8}deg`)
    visual.style.setProperty('--tilt-y', `${x * 8}deg`)
    visual.style.setProperty('--shift-x', `${x * 6}px`)
    visual.style.setProperty('--shift-y', `${y * 6}px`)
  }

  function handlePointerLeave(event) {
    const visual = event.currentTarget

    visual.style.setProperty('--tilt-x', '0deg')
    visual.style.setProperty('--tilt-y', '0deg')
    visual.style.setProperty('--shift-x', '0px')
    visual.style.setProperty('--shift-y', '0px')
  }

  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">
          <span aria-hidden="true" />
          full stack web developer
        </p>

        <h1 className="hero__title" id="hero-title">
          Hi, I&apos;m
          <span className="hero__name">Hilina Guesh.</span>
        </h1>

        <p className="hero__role">
          <span>Full-Stack Web Developer</span>
          <span aria-hidden="true" className="hero__role-divider">
            
          </span>
         
        </p>

        <p className="hero__intro">
          I specialize in building modern, responsive, and scalable web applications. 
          Passionate about developing real-time solutions, 
          designing seamless user experiences, 
          and solving real-world challenges through technology.
        </p>

        <div className="hero__actions">
          <a className="hero__button hero__button--primary" href="#projects">
            View My Projects
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" />
            </svg>
          </a>
          <a className="hero__button hero__button--secondary" href="#contact">
            Contact Me
          </a>
        </div>

        {(github || linkedin) && (
          <nav aria-label="Social profiles" className="hero__socials">
            {github && (
              <a href={github} rel="noreferrer" target="_blank">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.56 2.45 3.84 1.74.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                GitHub
              </a>
            )}
            {linkedin && (
              <a href={linkedin} rel="noreferrer" target="_blank">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5.2 3.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM3.7 9h3v11h-3V9Zm5 0h2.9v1.5h.1c.4-.8 1.4-1.8 2.9-1.8 3.1 0 3.7 2 3.7 4.6V20h-3v-5.9c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3V9Z" />
                </svg>
                LinkedIn
              </a>
            )}
          </nav>
        )}
      </div>

      <div
        className="hero__visual"
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
      >
        <div aria-hidden="true" className="hero__artifact">
          <span className="hero__artifact-orbit hero__artifact-orbit--outer" />
          <span className="hero__artifact-orbit hero__artifact-orbit--inner" />
          <span className="hero__artifact-orbit hero__artifact-orbit--equator" />
          <span className="hero__artifact-core" />
        </div>
        <div className="hero__portrait">
          <img
            alt="Portrait of Hilina Guesh"
            className="hero__portrait-image"
            src={profilePicture}
          />
        </div>
        <span aria-hidden="true" className="hero__visual-note">
          Building with curiosity
        </span>
      </div>
    </section>
  )
}

export default Hero
