import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ParticlesProvider } from '@tsparticles/react'

//Sections:
import FavoriteTechnology from './scripts/sites/favTech'
import AboutMeS from './scripts/sites/aboutMe'
import Techs from './scripts/sites/myTech'
import MyCertificatesSection from './scripts/sites/myCertificates'
import MyProjects from './scripts/sites/myProjects'
import Footer from './scripts/sites/footer'

import Navbar from './scripts/sites/header'

import { NavSection } from './scripts/data'

import BackgroundEffect from './scripts/atoms/BackgroundEffect'
import ParticlesInit from './scripts/atoms/particlesEngine'

//Styles:
import './styles/index.css'
import './styles/atoms.css'
import './styles/header.css'
import './styles/aboutMe.css'
import './styles/footer.css'
import './styles/favTech.css'
import './styles/myTech.css'
import './styles/myProjects.css'
import './styles/myCertificates.css'

function App() {
  const [activeSection, setActiveSection] = useState('AboutMe')

  useEffect(() => {
    // Create an observer to track when sections enter the viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Update active section when a section becomes visible
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, { threshold: 0.3 })

    // Find and observe each section element in the DOM
    NavSection.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    // Clean up and stop observing when the component unmounts
    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div>
      <BackgroundEffect />

      <Navbar active={activeSection} />

      <div className="appContent">
        <AboutMeS />

        <FavoriteTechnology />

        <Techs />

        <MyCertificatesSection />

        <MyProjects />

        <Footer />
      </div>
    </div>
  )
}

export default App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ParticlesProvider init={ParticlesInit}>
      <App />
    </ParticlesProvider>
  </StrictMode>,
)
