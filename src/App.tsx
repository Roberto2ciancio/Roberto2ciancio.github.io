import './App.css'
import { LazyMotion, MotionConfig } from 'motion/react'

const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default)
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Creations from './components/Creations'
import Skills from './components/Skills'
import ProofAI from './components/ProofAI'
import ProofFullstack from './components/ProofFullstack'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
      <Hero />
      <About />
      <Work />
      <Creations />
      <Skills />
      <div className="beam wrap" aria-hidden="true" />
      <ProofAI />
      <ProofFullstack />
      <Contact />
      <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
