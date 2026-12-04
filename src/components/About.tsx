import { intro } from '../data/cv'
import { images } from '../assets-src'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <Scroll3D className="about wrap" id="chi-sono">
      <SectionHead num="01" title="Chi sono" />
      <div className="about-grid">
        <img className="about-portrait" src={images.portrait} alt="Ritratto di Roberto Ciancio" loading="lazy" />
        <div>
          <p className="about-bio">{intro.bio}</p>
          <dl className="facts">
            {intro.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt className="mono">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Scroll3D>
  )
}
