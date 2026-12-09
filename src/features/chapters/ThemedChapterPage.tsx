import Link from 'next/link'
import Image from 'next/image'

import { Doodle } from '@/components/illustrations/Doodle'
import type { ThemedChapter } from '@/data/themed-chapters'

type ThemedChapterPageProps = {
  chapter: ThemedChapter
}

const sceneryByTheme = {
  learning: ['book', 'pencil', 'lightbulb', 'coffee'],
  travel: ['map', 'airplane', 'compass', 'cloud'],
  lens: ['camera', 'photo', 'tripod', 'star'],
  elsewhere: ['speech', 'letter', 'terminal', 'satellite'],
  playground: ['rocket', 'circuit', 'gear', 'robot'],
} as const

export function ThemedChapterPage({ chapter }: ThemedChapterPageProps) {
  const scenery = sceneryByTheme[chapter.theme]

  return (
    <main className={`chapter-page chapter-page--${chapter.theme}`}>
      <header className="chapter-page__hero">
        <Image
          className="chapter-page__hero-image"
          src={chapter.image}
          alt={chapter.imageAlt}
          width={1792}
          height={1024}
          priority
          sizes="(max-width: 760px) 100vw, (max-width: 1200px) 100vw, 76rem"
        />
        <Link href="/#chapters" className="back-link">← Back to the chapters</Link>
        <div className="chapter-page__hero-copy">
          <p className="eyebrow">{chapter.eyebrow}</p>
          <h1>{chapter.title}</h1>
          <p>{chapter.introduction}</p>
        </div>
        <div className="chapter-page__emblem" aria-hidden="true">
          <Doodle type={chapter.icon} size={88} />
          <Doodle type="star" size={24} />
          <Doodle type={chapter.theme === 'travel' ? 'cloud' : chapter.theme === 'lens' ? 'photo' : 'lightbulb'} size={32} />
        </div>
        <div className="chapter-page__scenery" aria-hidden="true">
          {scenery.map((icon, index) => <Doodle key={icon} type={icon} size={index === 0 ? 52 : 29} />)}
        </div>
      </header>

      <section className="chapter-page__details" aria-label={`${chapter.title} notes`}>
        {chapter.details.map((detail, index) => {
          const content = (
            <>
              <span className="chapter-page__detail-icon"><Doodle type={detail.icon} size={34} /></span>
              <p className="chapter-page__detail-label">{detail.label}</p>
              <h2>{detail.title}</h2>
              <p>{detail.body}</p>
            </>
          )

          return detail.href ? (
            <a key={detail.title} className="chapter-page__detail" href={detail.href} target={detail.href.startsWith('http') ? '_blank' : undefined} rel={detail.href.startsWith('http') ? 'noreferrer' : undefined}>
              {content}
            </a>
          ) : (
            <article key={detail.title} className="chapter-page__detail">
              {content}
            </article>
          )
        })}
      </section>

      <p className="chapter-page__closing">
        <Doodle type={chapter.theme === 'travel' ? 'map' : chapter.theme === 'learning' ? 'lightbulb' : chapter.icon} size={22} />
        Still gathering this chapter, one honest piece at a time.
      </p>
    </main>
  )
}
