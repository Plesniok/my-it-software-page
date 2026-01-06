import './App.css'
import { BackgroundLayers } from './components/BackgroundLayers'
import { CtaSection } from './components/CtaSection'
import { Hero } from './components/Hero'
import { ProcessSection } from './components/ProcessSection'
import { ProjectsSection } from './components/ProjectsSection'
import { Ribbon } from './components/Ribbon'
import { ServicesSection } from './components/ServicesSection'
import { Topbar } from './components/Topbar'
import { projects, services, steps } from './data/sections'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

function App() {
  useRevealOnScroll()
  return (
    <div className="page">
      <BackgroundLayers />

      <div className="content">
        <Topbar />
        <Hero />
        <Ribbon />
        <ServicesSection services={services} />
        <ProjectsSection projects={projects} />
        <ProcessSection steps={steps} />
        <CtaSection />
      </div>
    </div>
  )
}

export default App
