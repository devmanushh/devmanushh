import type { DoodlePlacement } from '@/types/doodles'

export const heroDoodles = [
  { type: 'music', x: '26%', y: '23%', size: 32, rotate: -10 },
  { type: 'home', x: '16%', y: '47%', size: 38, rotate: -3 },
  { type: 'book', x: '24%', y: '68%', size: 40, rotate: 7 },
  { type: 'globe', x: '14%', y: '80%', size: 44, rotate: -8 },
  { type: 'headphones', x: '79%', y: '25%', size: 43, rotate: 6 },
  { type: 'robot', x: '91%', y: '43%', size: 34, rotate: 8 },
  { type: 'camera', x: '85%', y: '59%', size: 39, rotate: -7 },
  { type: 'backpack', x: '78%', y: '80%', size: 43, rotate: 9 },
] satisfies DoodlePlacement[]

export const homeSectionDoodles = {
  chapters: [
    { type: 'book', x: '4%', y: '32%', size: 28, rotate: -8 },
    { type: 'rocket', x: '96%', y: '18%', size: 26, rotate: 18 },
    { type: 'leaf', x: '96%', y: '78%', size: 22, rotate: 12 },
  ],
  now: [
    { type: 'plant', x: '4%', y: '24%', size: 34, rotate: -6 },
    { type: 'compass', x: '96%', y: '60%', size: 25, rotate: 10 },
  ],
  note: [
    { type: 'shell', x: '5%', y: '18%', size: 25, rotate: -12 },
    { type: 'butterfly', x: '93%', y: '17%', size: 24, rotate: 10 },
    { type: 'kite', x: '7%', y: '68%', size: 34, rotate: -9 },
    { type: 'telescope', x: '93%', y: '67%', size: 31, rotate: 8 },
    { type: 'music', x: '14%', y: '88%', size: 20, rotate: 7 },
    { type: 'satellite', x: '87%', y: '87%', size: 22, rotate: -8 },
  ],
} satisfies Record<'chapters' | 'now' | 'note', DoodlePlacement[]>

export const chapterDoodles = [
  'person-repairing',
  'person-reading',
  'person-walking',
  'person-camera',
  'speech',
  'rocket',
] as const
