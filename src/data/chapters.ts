import type { DoodleName } from '@/types/doodles'

export type Chapter = {
  number: string
  label: string
  subtitle: string
  href: string
  doodle: DoodleName
}

export const journeyRailCopy = {
  label: 'A gentle railway journey with a small station stop',
  illustrationAlt: 'A hand-drawn railway with a small train and a tiny station.',
  trainHornLabel: 'Play a 1.5 second train horn',
}

export const chapterOrbitCopy = {
  label: 'A visual map of the chapters in this archive',
  eyebrow: 'The chapters',
  title: 'A universe of little things.',
  note: 'A life told through different chapters.',
}

export const chapterOrbitPositions = [
  { x: '16%', y: '28%' },
  { x: '50%', y: '12%' },
  { x: '84%', y: '28%' },
  { x: '84%', y: '75%' },
  { x: '50%', y: '89%' },
  { x: '16%', y: '75%' },
] as const

export const chapters: Chapter[] = [
  { number: '01', label: 'Work & Career', subtitle: 'professional journey', href: '/career', doodle: 'person-repairing' },
  { number: '02', label: 'The Learning Curve', subtitle: 'studies, growth, knowledge', href: '/learning', doodle: 'person-reading' },
  { number: '03', label: 'Somewhere Else', subtitle: 'travel, places, memories', href: '/travel', doodle: 'person-walking' },
  { number: '04', label: 'Through My Lens', subtitle: 'photography, vlogs, visual stories', href: '/lens', doodle: 'person-camera' },
  { number: '05', label: 'Elsewhere', subtitle: 'socials, internet presence, links', href: '/elsewhere', doodle: 'speech' },
  { number: '06', label: 'The Playground', subtitle: 'experiments, side projects, curious ideas', href: '/playground', doodle: 'rocket' },
]
