import Image from 'next/image'

import { Doodle } from '@/components/illustrations/Doodle'
import { site } from '@/content/site'

type EditorialCharacterProps = {
  placement?: 'accent' | 'hero' | 'orbit'
  showCaption?: boolean
}

export function EditorialCharacter({ placement = 'accent', showCaption = true }: EditorialCharacterProps) {
  return (
    <figure className={`editorial-character editorial-character--${placement}`}>
      <span className="editorial-character__spark editorial-character__spark--one" aria-hidden="true">
        <Doodle type="star" size={20} />
      </span>
      <span className="editorial-character__spark editorial-character__spark--two" aria-hidden="true">
        <Doodle type="leaf" size={25} />
      </span>
      <Image
        className="editorial-character__portrait"
        src="/images/profile/hero-editorial-cartoon.png"
        alt={site.hero.characterAlt}
        width={1254}
        height={1254}
        preload
        sizes="(max-width: 760px) 190px, 360px"
      />
      {showCaption ? <figcaption>{site.hero.characterCaption}</figcaption> : null}
    </figure>
  )
}
