import { Doodle } from '@/components/illustrations/Doodle'
import { site } from '@/content/site'

export function ContactLinks() {
  const { contact } = site

  return (
    <section className="contact-links" id="contact" aria-labelledby="contact-title">
      <div className="contact-links__heading">
        <p className="eyebrow">{contact.eyebrow}</p>

        <div>
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.introduction}</p>
        </div>
      </div>

      <ul className="contact-links__list">
        {contact.links.map((link) => {
          const isExternal = link.href.startsWith('http')

          return (
            <li key={link.label}>
              <a href={link.href} {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <Doodle type={link.doodle} size={31} />
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
