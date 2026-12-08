import type { DoodlePlacement, EditorialDoodlePlacement } from '@/types/doodles'

export const heroEditorialDoodles = [
  { id: 'guitar', src: '/images/doodles/guitar.png', x: '26%', y: '23%', width: 'clamp(7rem, 9vw, 9rem)', rotate: -10 },
  { id: 'home', src: '/images/doodles/home.png', x: '16%', y: '47%', width: 'clamp(8rem, 11vw, 11rem)', rotate: -3 },
  { id: 'books', src: '/images/doodles/books.png', x: '24%', y: '68%', width: 'clamp(7.5rem, 10vw, 10rem)', rotate: 7 },
  { id: 'globe', src: '/images/doodles/globe-travel.png', x: '14%', y: '80%', width: 'clamp(8rem, 12vw, 12rem)', rotate: -8 },
  { id: 'headphones', src: '/images/doodles/headphones.png', x: '79%', y: '25%', width: 'clamp(9rem, 12vw, 12rem)', rotate: 6 },
  { id: 'robot', src: '/images/doodles/robot.png', x: '91%', y: '43%', width: 'clamp(6rem, 8vw, 8rem)', rotate: 8 },
  { id: 'camera', src: '/images/doodles/camera.png', x: '85%', y: '59%', width: 'clamp(8rem, 11vw, 11rem)', rotate: -7 },
  { id: 'backpack', src: '/images/doodles/backpack.png', x: '78%', y: '80%', width: 'clamp(9rem, 12vw, 12rem)', rotate: 9 },
] satisfies EditorialDoodlePlacement[]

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
    { type: 'letter', x: '4%', y: '20%', size: 27, rotate: -7 },
    { type: 'star', x: '96%', y: '74%', size: 18, rotate: 12 },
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
