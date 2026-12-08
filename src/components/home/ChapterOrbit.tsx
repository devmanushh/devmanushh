import type { CSSProperties } from 'react'

import { EditorialCharacter } from '@/components/character/EditorialCharacter'
import { Doodle } from '@/components/illustrations/Doodle'
import { chapterOrbitCopy, chapterOrbitPositions, chapters } from '@/content/chapters'

export function ChapterOrbit() {
  return (
    <div className="chapter-orbit" aria-label={chapterOrbitCopy.label}>
      <p className="chapter-orbit__note">{chapterOrbitCopy.note}</p>
      <div className="chapter-orbit__canvas">
        <svg className="chapter-orbit__rings" viewBox="0 0 1200 650" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="600" cy="325" rx="500" ry="202" />
          <ellipse cx="600" cy="325" rx="376" ry="142" />
          <ellipse cx="600" cy="325" rx="242" ry="84" />
        </svg>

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
                  '--orbit-stop-rotate': `${position.rotate}deg`,
                } as CSSProperties}
              >
                <Doodle type={chapter.doodle} size={44} />
                <span className="chapter-orbit__number">{chapter.number}</span>
                <span className="chapter-orbit__label">{chapter.label}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
