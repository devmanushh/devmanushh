import type { ReactNode } from 'react'

import type { DoodleName } from '@/types/doodles'

import { Doodle } from './Doodle'

type SectionMarkerProps = {
  icon: DoodleName
  children: ReactNode
}

export function SectionMarker({ icon, children }: SectionMarkerProps) {
  return (
    <span className="section-marker">
      <Doodle type={icon} size={16} />
      <span>{children}</span>
    </span>
  )
}
