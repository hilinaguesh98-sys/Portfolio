import siteConfig from '../data/siteConfig.js'
import './Footer.css'

function Footer() {
  const { github, linkedin } = siteConfig.links

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <strong>{siteConfig.name}</strong>
          <span>{siteConfig.role}</span>
        </div>
        <p className="site-footer__copyright">
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div
          aria-label="Social profile links"
          className="site-footer__links"
          role="group"
        >
          {github ? (
            <a href={github} rel="noreferrer" target="_blank">
              GitHub
            </a>
          ) : (
            <span>GitHub profile to be added</span>
          )}
          {linkedin ? (
            <a href={linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          ) : (
            <span>LinkedIn profile to be added</span>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
