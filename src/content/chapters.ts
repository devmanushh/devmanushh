import type { DoodleName } from '@/types/doodles'

export type Chapter = {
  number: string
  label: string
  doodle: DoodleName
}

export const journeyRailCopy = {
  label: 'A whimsical heart-shaped railway journey',
  illustrationAlt: 'A hand-drawn railway with a heart-shaped loop and a small train.',
  trainHornLabel: 'Play a 1.5 second train horn',
}

export const chapterOrbitCopy = {
  label: 'A visual map of the chapters in this archive',
  note: 'A universe of little things.',
}

export const chapterOrbitPositions = [
  { x: '17%', y: '30%', rotate: -8 },
  { x: '50%', y: '15%', rotate: 2 },
  { x: '83%', y: '29%', rotate: 8 },
  { x: '77%', y: '73%', rotate: -9 },
  { x: '35%', y: '83%', rotate: 5 },
  { x: '9%', y: '61%', rotate: -6 },
] as const

export const chapters: Chapter[] = [
  { number: '01', label: 'Work & Career', doodle: 'person-repairing' },
  { number: '02', label: 'The Learning Curve', doodle: 'person-reading' },
  { number: '03', label: 'Somewhere Else', doodle: 'person-walking' },
  { number: '04', label: 'Through My Lens', doodle: 'person-camera' },
  { number: '05', label: 'Elsewhere', doodle: 'speech' },
  { number: '06', label: 'The Playground', doodle: 'rocket' },
]
