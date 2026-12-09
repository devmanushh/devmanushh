import { site } from '@/data/site'
import { SectionMarker } from '@/components/illustrations/SectionMarker'

export function PersonalBlog() {
  const { blog } = site

  return (
    <section className="personal-blog" id="journal" aria-labelledby="journal-title">
      <div className="personal-blog__heading">
        <p className="eyebrow"><SectionMarker icon="pencil">{blog.eyebrow}</SectionMarker></p>

        <div>
          <h2 id="journal-title">{blog.title}</h2>
          <p>{blog.introduction}</p>
        </div>
      </div>

      <ol className="personal-blog__entries">
        {blog.entries.map((entry, index) => (
          <li className="personal-blog__entry" key={entry.title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>

            <article>
              <p>{entry.kind}</p>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
