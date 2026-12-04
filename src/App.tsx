import './App.css'
import { LazyMotion, MotionConfig } from 'motion/react'
import SceneCanvas from './components/SceneCanvas'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Creations from './components/Creations'
import Skills from './components/Skills'
import ProofAI from './components/ProofAI'
import ProofFullstack from './components/ProofFullstack'
import Contact from './components/Contact'
import Footer from './components/Footer'

const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default)

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SceneCanvas />
        <Hero />
        <main>
          <About />
          <Work />
          <Creations />
          <Skills />
          <ProofAI />
          <ProofFullstack />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
