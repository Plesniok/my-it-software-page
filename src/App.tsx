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
    <div className="relative flex min-h-screen justify-center text-[#d9d9d9]">
      <BackgroundLayers />

      <div className="relative z-10 w-full max-w-[1400px] px-5 pb-12 pt-6 sm:px-7 lg:px-12">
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
