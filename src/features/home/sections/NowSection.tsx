import { site } from '@/data/site'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { HomeSectionDoodles } from '@/features/home/visuals/DoodleWorld'

export function NowSection() {
  return (
    <section className="now" id="now" aria-labelledby="now-title">
      <HomeSectionDoodles section="now" />
      <p id="now-title" className="eyebrow"><SectionMarker icon="clock">{site.now.eyebrow}</SectionMarker></p>
      <p className="now__body">{site.now.body}</p>
    </section>
  )
}
