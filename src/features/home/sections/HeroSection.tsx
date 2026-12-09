import Link from 'next/link'

import { EditorialCharacter } from '@/components/illustrations/characters/EditorialCharacter'
import { SectionMarker } from '@/components/illustrations/SectionMarker'
import { site } from '@/data/site'
import { HeroDoodleWorld } from '@/features/home/visuals/DoodleWorld'

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">{site.title}</h1>
      <HeroDoodleWorld />

      <div className="hero__content">
        <div className="hero__copy">
          <p className="eyebrow">
            <SectionMarker icon="compass">Life, work &amp; everything in between</SectionMarker>
          </p>
          <EditorialCharacter placement="hero" />
          <p className="hero__introduction">{site.hero.introduction}</p>
          <p className="hero__body">{site.hero.body}</p>
          <Link href="/#chapters" className="text-link hero__link">
            Explore the chapters <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
