import { Doodle } from '@/components/illustrations/Doodle'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { site } from '@/data/site'

export function Playground() {
  const { playground } = site

  return (
    <section className="playground" id="playground" aria-labelledby="playground-title">
      <div className="playground__heading">
        <p className="eyebrow"><SectionMarker icon="rocket">{playground.eyebrow}</SectionMarker></p>
        <p id="playground-title" className="playground__introduction">{playground.introduction}</p>
      </div>

      <div className="playground__ideas">
        {playground.items.map((item, index) => (
          <article key={item.title}>
            <span className="playground__idea-index" aria-hidden="true">/{String(index + 1).padStart(2, '0')}</span>
            <Doodle className="playground__idea-icon" type={item.doodle} size={38} />
            <p>{item.label}</p>
            <h3>{item.title}</h3>
            <span>{item.body}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
