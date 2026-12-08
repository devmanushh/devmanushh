import { Doodle } from '@/components/illustrations/Doodle'
import { site } from '@/content/site'

export function Playground() {
  const { playground } = site

  return (
    <section className="playground" id="playground" aria-labelledby="playground-title">
      <div className="playground__heading">
        <p className="eyebrow">{playground.eyebrow}</p>

        <div>
          <h2 id="playground-title">{playground.title}</h2>
          <p>{playground.introduction}</p>
        </div>
      </div>

      <div className="playground__ideas">
        {playground.items.map((item) => (
          <article key={item.title}>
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
