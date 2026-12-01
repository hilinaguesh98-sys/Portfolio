import Layout from './components/Layout.jsx'
import Navigation from './components/Navigation.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'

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
        <Contact />
      </main>
      <Footer />
    </Layout>
  )
}

export default App
