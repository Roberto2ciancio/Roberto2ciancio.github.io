import { experience } from '../data/cv'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function Work() {
  return (
    <Scroll3D className="work wrap" id="esperienza">
      <SectionHead num="02" title="Esperienza" />
      <ol className="rows">
        {experience.map((job) => (
          <li className="row work-row" key={job.role + job.period}>
            <span className="mono row-meta nums">{job.period}</span>
            <div className="work-main">
              <h3 className="row-title">{job.role}</h3>
              <p className="mono row-sub">{job.place}</p>
            </div>
            <p className="work-desc">{job.description}</p>
          </li>
        ))}
      </ol>
    </Scroll3D>
  )
}
