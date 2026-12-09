import { site } from '@/data/site'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { HomeSectionDoodles } from '@/features/home/visuals/DoodleWorld'

export function PersonalNoteSection() {
  return (
    <section className="personal-note" id="note" aria-labelledby="note-title">
      <HomeSectionDoodles section="note" />
      <div className="personal-note__copy">
        <h2 id="note-title"><SectionMarker icon="star">{site.note.title}</SectionMarker></h2>
        <p>{site.note.body}</p>
        <p>{site.note.signature}</p>
      </div>
    </section>
  )
}
