import heroPicture from '../assets/hero.png'
import './Hero.css'

function Hero() {
  return (
    <section aria-label="Hero" className="hero">
      <img
        alt="Hilina Guesh portfolio hero"
        className="hero__image"
        src={heroPicture}
      />
    </section>
  )
}

export default Hero
