import { HomeSectionDoodles } from '@/features/home/visuals/DoodleWorld'

import { ChapterOrbit } from './ChapterOrbit'
import { JourneyRail } from './JourneyRail'

export function ChapterMenu() {
  return (
    <section className="chapters" id="chapters" aria-labelledby="chapters-title">
      <HomeSectionDoodles section="chapters" />
      <JourneyRail />
      <ChapterOrbit />
    </section>
  )
}
