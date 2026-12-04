import { profile } from '../data/cv'
import { useReveal } from '../hooks/useReveal'
import { useHeroIntro } from '../hooks/useHeroIntro'
import Pill from './Pill'

const title = 'Sviluppatore fullstack junior a Roma'

const stats = [
  { value: 14, label: 'Certificazioni AI' },
  { value: 17, label: 'Certificazioni Full-Stack' },
  { value: 4, label: 'Esperienze sul campo' },
]

export default function Hero() {
  const introRef = useHeroIntro<HTMLElement>()
  const ref = useReveal<HTMLDivElement>()
  return (
    <header className="hero" ref={introRef}>
      <nav className="hero-nav wrap">
        <span className="hero-nav-mark">Roberto Ciancio</span>
        <div className="hero-nav-links">
          <a className="link small" href="#esperienza">Esperienza</a>
          <a className="link small" href="#creazioni">Creazioni</a>
          <a className="link small" href="#competenze">Competenze</a>
          <a className="link small" href="#certificazioni-ai">Certificazioni AI</a>
          <a className="link small" href="#certificazioni-fullstack">Full-Stack</a>
          <a className="link small" href="#contatti">Contatti</a>
        </div>
        <Pill className="hero-nav-cta" href={profile.cvFile} download>
          <span>Scarica il CV</span>
        </Pill>
      </nav>

      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-content wrap" ref={ref} data-reveal>
        <span className="badge hero-badge" data-reveal>Disponibile per nuove opportunità</span>
        <h1 className="hero-title">
          {title.split(' ').map((word, i) => (
            <span key={i}>
              {i > 0 && ' '}
              <span className="hero-word">{word}</span>
            </span>
          ))}
        </h1>
        <p className="lead hero-lead" data-reveal>
          Supporto IT sul campo, poi un bootcamp intensivo EPICODE per passare a React e Java. Il prossimo
          obiettivo è la laurea in Informatica, seguita da una magistrale in Cybersecurity.
        </p>
        <div className="hero-actions" data-reveal>
          <Pill href={profile.cvFile} download>
            <span>Scarica il CV</span>
          </Pill>
          <Pill variant="outline" href="#contatti">
            <span>Scriviamoci</span>
          </Pill>
        </div>
        <div className="hero-stats" data-reveal>
          {stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="hero-stat-num nums" data-count={stat.value}>{stat.value}</span>
              <span className="small muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
