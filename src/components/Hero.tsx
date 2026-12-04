import { profile } from '../data/cv'
import { useHeroIntro } from '../hooks/useHeroIntro'
import Pill from './Pill'

const nameLines = ['Roberto', 'Ciancio']

const links = [
  ['#esperienza', 'Esperienza'],
  ['#creazioni', 'Creazioni'],
  ['#competenze', 'Competenze'],
  ['#certificazioni-ai', 'Certificazioni'],
  ['#contatti', 'Contatti'],
] as const

export default function Hero() {
  const ref = useHeroIntro<HTMLElement>()
  return (
    <header className="hero" id="top" ref={ref}>
      <nav className="nav wrap" aria-label="Sezioni">
        <a className="nav-mark mono" href="#top">R.C.</a>
        <ul className="nav-links">
          {links.map(([href, label]) => (
            <li key={href}><a className="link mono" href={href}>{label}</a></li>
          ))}
        </ul>
        <a className="link mono nav-cv" href={profile.cvFile} download>CV.pdf</a>
      </nav>

      <div className="hero-body wrap">
        <p className="hero-kicker mono" data-intro>Sviluppatore fullstack junior · Roma</p>
        <h1 className="hero-name" aria-label={profile.name}>
          {nameLines.map((line) => (
            <span className="hero-line" key={line} aria-hidden="true">
              {[...line].map((ch, i) => (
                <span className="hero-char" key={i}>{ch}</span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-lead" data-intro>
          Ho iniziato riparando PC e passando cavi di rete. Oggi scrivo interfacce in React e servizi in Java,
          e intanto studio per la laurea in Informatica.
        </p>
        <div className="hero-actions" data-intro>
          <Pill href={profile.cvFile} download>Scarica il CV</Pill>
          <Pill variant="outline" href="#contatti">Contattami</Pill>
        </div>
      </div>
      <p className="hero-hint mono" aria-hidden="true">Scorri</p>
    </header>
  )
}
