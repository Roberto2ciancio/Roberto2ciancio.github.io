import { aiCertifications } from '../data/cv'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function ProofAI() {
  return (
    <Scroll3D className="proof-ai wrap" id="certificazioni-ai">
      <SectionHead num="05" title="Certificazioni AI" note={`Anthropic Academy · ${aiCertifications.length} corsi`} />
      <ul className="rows">
        {aiCertifications.map((cert) => (
          <li className="row cert-row" key={cert.title}>
            <span className="mono row-meta nums">{cert.date}</span>
            <span className="cert-title">{cert.title}</span>
            <a className="link mono" href={cert.verifyUrl} target="_blank" rel="noreferrer">Verifica</a>
          </li>
        ))}
      </ul>
    </Scroll3D>
  )
}
