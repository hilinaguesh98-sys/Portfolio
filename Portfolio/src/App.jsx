import Layout from './components/Layout.jsx'
import Navigation from './components/Navigation.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Education from './sections/Education.jsx'

const sectionIds = ['contact']

function App() {
  return (
    <Layout>
      <Navigation />
      <main className="page-main" id="home">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        {sectionIds.map((sectionId) => (
          <span
            aria-hidden="true"
            className="section-anchor"
            id={sectionId}
            key={sectionId}
          />
        ))}
      </main>
    </Layout>
  )
}

export default App
