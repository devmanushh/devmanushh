import Link from 'next/link'

import { EditorialCharacter } from '@/components/character/EditorialCharacter'
import { ChapterMenu } from '@/components/home/ChapterMenu'
import { ContactLinks } from '@/components/home/ContactLinks'
import { PersonalBlog } from '@/components/home/PersonalBlog'
import { Playground } from '@/components/home/Playground'
import { HeroDoodleWorld, HomeSectionDoodles, JourneyDivider } from '@/components/illustrations/DoodleWorld'
import { HikingJourney } from '@/components/illustrations/HikingJourney'
import { site } from '@/content/site'

export default function HomePage() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="sr-only">{site.title}</h1>
        <HeroDoodleWorld />

        <div className="hero__content">
          <div className="hero__copy">
            <p className="eyebrow">Life, work &amp; everything in between</p>
            <EditorialCharacter placement="hero" />
            <p className="hero__introduction">{site.hero.introduction}</p>
            <p className="hero__body">{site.hero.body}</p>
            <Link href="/#chapters" className="text-link hero__link">
              Explore the chapters <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </section>

      <PersonalBlog />
      <ChapterMenu />
      <JourneyDivider journey="rail" />
      <Playground />
      <ContactLinks />

      <section className="now" id="now" aria-labelledby="now-title">
        <HomeSectionDoodles section="now" />
        <p className="eyebrow">{site.now.eyebrow}</p>
        <div>
          <h2 id="now-title">{site.now.title}</h2>
          <p>{site.now.body}</p>
        </div>
        <p className="now__counter" aria-hidden="true">/ 01</p>
      </section>

      <section className="personal-note" id="note" aria-labelledby="note-title">
        <HomeSectionDoodles section="note" />
        <div className="personal-note__copy">
          <h2 id="note-title">{site.note.title}</h2>
          <p>{site.note.body}</p>
          <p>{site.note.signature}</p>
        </div>
      </section>

      <HikingJourney />

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__rule" aria-hidden="true" />
          <div className="site-footer__copy">
            <p className="site-footer__name">
              <span>{site.name}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 8.5c0 5-8 11-8 11s-8-6-8-11a4 4 0 0 1 7-2.5l1 1.3 1-1.3a4 4 0 0 1 7 2.5Z" />
              </svg>
            </p>
            <p>{site.footer}</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
