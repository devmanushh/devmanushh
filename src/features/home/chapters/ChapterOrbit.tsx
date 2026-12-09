import type { CSSProperties } from 'react'
import Link from 'next/link'

import { EditorialCharacter } from '@/components/illustrations/characters/EditorialCharacter'
import { Doodle } from '@/components/illustrations/Doodle'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { chapterOrbitCopy, chapterOrbitPositions, chapters } from '@/data/chapters'

export function ChapterOrbit() {
  return (
    <div className="chapter-orbit" aria-label={chapterOrbitCopy.label}>
      <header className="chapter-orbit__heading">
        <p className="eyebrow"><SectionMarker icon="planet">{chapterOrbitCopy.eyebrow}</SectionMarker></p>
        <h2 id="chapters-title">{chapterOrbitCopy.title}</h2>
        <p>{chapterOrbitCopy.note}</p>
      </header>

      <div className="chapter-orbit__canvas">
        <svg className="chapter-orbit__rings" viewBox="0 0 1200 650" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="600" cy="325" rx="500" ry="202" />
          <ellipse cx="600" cy="325" rx="376" ry="142" />
          <ellipse cx="600" cy="325" rx="242" ry="84" />
        </svg>

        <span className="chapter-orbit__ground-shadow" aria-hidden="true" />
        <EditorialCharacter placement="orbit" showCaption={false} />

        <ol className="chapter-orbit__stops">
          {chapters.map((chapter, index) => {
            const position = chapterOrbitPositions[index]

            return (
              <li
                key={chapter.number}
                style={{
                  '--orbit-stop-x': position.x,
                  '--orbit-stop-y': position.y,
                } as CSSProperties}
              >
                <Link className="chapter-orbit__node" href={chapter.href}>
                  <Doodle type={chapter.doodle} size={52} />
                  <span className="chapter-orbit__number">{chapter.number}</span>
                  <span className="chapter-orbit__label">
                    <span>{chapter.label}</span>
                    <small>{chapter.subtitle}</small>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
