import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { contactRows, profile } from '../data/cv'
import Scroll3D from './Scroll3D'
import SectionHead from './SectionHead'

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = async (e: React.MouseEvent, copy: string | null, label: string) => {
    if (!copy || !navigator.clipboard) return
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(copy)
      setCopied(label)
      window.setTimeout(() => setCopied((current) => (current === label ? null : current)), 1800)
    } catch {
      window.location.href = contactRows.find((r) => r.label === label)?.href ?? '#'
    }
  }

  return (
    <Scroll3D className="contact wrap" id="contatti">
      <SectionHead num="07" title="Contatti" />
      <p className="contact-lead">
        Cerco un posto come sviluppatore fullstack, a Roma o da remoto. Scrivimi a{' '}
        <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <ul className="rows">
        {contactRows.map((row) => {
          const isCopied = copied === row.label
          return (
            <li key={row.label}>
              <a
                className="row contact-row"
                href={row.href}
                target={row.href.startsWith('http') ? '_blank' : undefined}
                rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                onClick={(e) => handleCopy(e, row.copy, row.label)}
              >
                <span className="mono row-meta">{row.label}</span>
                <span className="contact-value" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span
                      key={isCopied ? 'copied' : 'value'}
                      className={isCopied ? 'is-copied' : undefined}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ type: 'spring', visualDuration: 0.25, bounce: 0.2 }}
                    >
                      {isCopied ? 'Copiato negli appunti' : row.value}
                    </m.span>
                  </AnimatePresence>
                </span>
                <span className="mono contact-action">{row.copy ? 'Copia' : 'Apri'}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </Scroll3D>
  )
}
