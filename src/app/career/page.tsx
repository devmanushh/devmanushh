import Link from 'next/link'

import { Doodle } from '@/components/illustrations/Doodle'
import { career } from '@/content/career'

export default function CareerPage() {
  return (
    <main className="career-page">
      <header className="career-hero">
        <div className="career-doodles" aria-hidden="true">
          <Doodle type="gear" size={38} />
          <Doodle type="terminal" size={44} />
          <Doodle type="robot" size={50} />
          <Doodle type="circuit" size={36} />
        </div>
        <Link href="/" className="back-link">← Back to the archive</Link>
        <p className="eyebrow">{career.eyebrow}</p>
        <h1>{career.title}</h1>
        <p>{career.introduction}</p>
      </header>

      <section className="career-index" aria-label="Career chapter index">
        {career.sections.map((section) => (
          <article key={section.index}>
            <p>{section.index}</p>
            <div>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="career-principles" aria-labelledby="principles-title">
        <div>
          <p className="eyebrow">{career.principles.eyebrow}</p>
          <h2 id="principles-title">{career.principles.title}</h2>
        </div>
        <ol>
          {career.principles.items.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
