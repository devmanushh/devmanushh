import { HomeSectionDoodles } from '@/components/illustrations/DoodleWorld'

import { ChapterOrbit } from './ChapterOrbit'
import { JourneyRail } from './JourneyRail'

export function ChapterMenu() {
  return (
    <section className="chapters" id="chapters" aria-labelledby="chapters-title">
      <HomeSectionDoodles section="chapters" />
      <h2 id="chapters-title" className="sr-only">The chapters</h2>
      <JourneyRail />
      <ChapterOrbit />
    </section>
  )
}
