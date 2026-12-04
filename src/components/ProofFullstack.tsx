import { fullstackDiploma, fullstackModules } from '../data/cv'
import Pill from './Pill'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function ProofFullstack() {
  return (
    <Scroll3D className="proof-fs wrap" id="certificazioni-fullstack">
      <SectionHead num="06" title="Full-Stack" note={`${fullstackDiploma.issuer} · ${fullstackModules.length + 1} certificati`} />
      <div className="diploma">
        <div>
          <p className="mono row-meta">{fullstackDiploma.date}</p>
          <h3 className="diploma-title">Diploma {fullstackDiploma.title}</h3>
          <p className="muted">{fullstackDiploma.issuer}, percorso completo</p>
        </div>
        <div className="diploma-actions">
          <Pill href={fullstackDiploma.pdfUrl} download>Scarica il PDF</Pill>
          <Pill variant="outline" href={fullstackDiploma.verifyUrl} target="_blank" rel="noreferrer">Verifica</Pill>
        </div>
      </div>
      <ul className="rows">
        {fullstackModules.map((mod) => (
          <li className="row module-row" key={mod.verifyUrl}>
            <span className="mono row-meta nums">{mod.date}</span>
            <span className="mono module-track">{mod.track}{mod.module ? ` ${mod.module}` : ''}</span>
            <span className="module-skills">{mod.skills}</span>
            <a className="link mono" href={mod.verifyUrl} target="_blank" rel="noreferrer">Verifica</a>
          </li>
        ))}
      </ul>
    </Scroll3D>
  )
}
