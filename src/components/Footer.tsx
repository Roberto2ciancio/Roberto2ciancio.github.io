import { profile } from '../data/cv'

export default function Footer() {
  return (
    <footer className="footer wrap">
      <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
      <div className="footer-links">
        <a className="link mono" href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="link mono" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        <a className="link mono" href="#top">Torna su</a>
      </div>
    </footer>
  )
}
