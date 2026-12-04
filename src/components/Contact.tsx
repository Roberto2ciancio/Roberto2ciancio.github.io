import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { contactRows, profile } from '../data/cv'
import { useReveal } from '../hooks/useReveal'
import Pill from './Pill'

export default function Contact() {
  const ref = useReveal<HTMLDivElement>()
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
    <section className="contact section wrap" id="contatti" ref={ref} data-reveal>
      <div className="contact-card card">
        <h2 className="section-heading contact-heading">Scriviamoci</h2>
        <p className="muted contact-sub">
          Disponibile per nuove opportunità come sviluppatore fullstack, a Roma e da remoto.
        </p>
        <div className="contact-rows">
          {contactRows.map((row) => {
            const isCopied = copied === row.label
            return (
              <a
                className="contact-row"
                key={row.label}
                href={row.href}
                target={row.href.startsWith('http') ? '_blank' : undefined}
                rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                onClick={(e) => handleCopy(e, row.copy, row.label)}
                data-reveal
              >
                <span className="small muted contact-row-label">{row.label}</span>
                <span className="contact-row-value" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span
                      key={isCopied ? 'copied' : 'value'}
                      className={isCopied ? 'contact-row-copied' : undefined}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ type: 'spring', visualDuration: 0.25, bounce: 0.2 }}
                    >
                      {isCopied ? 'Copiato negli appunti' : row.value}
                    </m.span>
                  </AnimatePresence>
                </span>
              </a>
            )
          })}
        </div>
        <Pill className="contact-cta" href={`mailto:${profile.email}`}>
          <span>Inviami un'email</span>
        </Pill>
      </div>
    </section>
  )
}
