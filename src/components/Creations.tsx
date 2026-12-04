import { creations } from '../data/cv'
import Pill from './Pill'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function Creations() {
  return (
    <Scroll3D className="creations wrap" id="creazioni">
      <SectionHead num="03" title="Creazioni" note={`${creations.length} progetti online`} />
      <ul className="rows">
        {creations.map((item) => (
          <li className="row creation" key={item.name}>
            <img className="creation-icon" src={item.icon} alt="" width={512} height={512} loading="lazy" />
            <div className="creation-body">
              <h3 className="creation-name">{item.name}</h3>
              <p className="creation-desc">{item.description}</p>
              <p className="mono creation-stack">{item.stack.join(' / ')}</p>
              <div className="creation-actions">
                <Pill href={item.appUrl} target="_blank" rel="noreferrer">{item.appLabel ?? "Apri l'app"}</Pill>
                {item.demoUrl && (
                  <Pill variant="outline" href={item.demoUrl} target="_blank" rel="noreferrer">Provala senza account</Pill>
                )}
              </div>
              {item.install && <p className="small muted creation-install">{item.install}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Scroll3D>
  )
}
