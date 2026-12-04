import { skills } from '../data/cv'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function Skills() {
  return (
    <Scroll3D className="skills wrap" id="competenze">
      <SectionHead num="04" title="Competenze" />
      <dl className="skills-grid">
        {skills.map((skill) => (
          <div className="skill" key={skill.label}>
            <dt className="mono">{skill.label}</dt>
            {skill.detail.split(' · ').map((tech) => (
              <dd key={tech}>{tech}</dd>
            ))}
          </div>
        ))}
      </dl>
    </Scroll3D>
  )
}
