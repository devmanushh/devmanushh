import { Doodle } from '@/components/illustrations/Doodle'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { site } from '@/data/site'

export function ContactLinks() {
  const { contact } = site

  return (
    <section className="contact-links" id="contact" aria-labelledby="contact-title">
      <header className="contact-links__heading">
        <h2 id="contact-title"><SectionMarker icon="letter">{contact.eyebrow}</SectionMarker></h2>
        <p className="contact-links__handle-note">{contact.handleNote}</p>
      </header>

      <ul className="contact-links__list">
        {contact.links.map((link, index) => {
          const isExternal = link.href.startsWith('http')

          return (
            <li key={link.label}>
              <a href={link.href} {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span className="contact-links__index" aria-hidden="true">/{String(index + 1).padStart(2, '0')}</span>
                <Doodle type={link.doodle} size={31} />
                <span className="contact-links__copy">
                  <span className="contact-links__label">{link.label}</span>
                  <strong>{link.value}</strong>
                  <small>{link.note}</small>
                </span>
                <span className="contact-links__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
