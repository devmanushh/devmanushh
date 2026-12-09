import Link from 'next/link'
import Image from 'next/image'

import { Doodle } from '@/components/illustrations/Doodle'
import { career } from '@/data/career'

export default function CareerPage() {
  return (
    <main className="career-page">
      <header className="career-hero">
        <Image
          className="career-hero__image"
          src="/images/chapters/career-workbench.png"
          alt="An illustrated engineering desk with architecture sketches, a laptop, server blocks, and a small robot."
          width={1792}
          height={1024}
          priority
          sizes="(max-width: 760px) 100vw, (max-width: 1200px) 100vw, 70rem"
        />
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

      <section className="career-projects" aria-labelledby="career-projects-title">
        <div className="career-projects__heading">
          <p className="eyebrow">Selected from GitHub</p>
          <h2 id="career-projects-title">Projects with a point of view.</h2>
          <a href={career.githubUrl} target="_blank" rel="noreferrer" className="text-link">View GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div className="career-projects__list">
          {career.projects.map((project, index) => (
            <a key={project.title} href={project.href} target="_blank" rel="noreferrer">
              <span>/{String(index + 1).padStart(2, '0')}</span>
              <Doodle type={project.doodle} size={36} />
              <div>
                <p>{project.kind}</p>
                <h3>{project.title}</h3>
                <small>{project.body}</small>
              </div>
            </a>
          ))}
        </div>
      </section>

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
