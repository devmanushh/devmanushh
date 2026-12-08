export const doodleNames = [
  'airplane',
  'balloon',
  'backpack',
  'bicycle',
  'bird',
  'book',
  'brush',
  'butterfly',
  'camera',
  'cloud',
  'coffee',
  'compass',
  'circuit',
  'clock',
  'door',
  'flower',
  'flag',
  'gamepad',
  'gear',
  'globe',
  'headphones',
  'home',
  'kite',
  'laptop',
  'letter',
  'leaf',
  'lightbulb',
  'magnify',
  'map',
  'microphone',
  'mountain',
  'music',
  'note',
  'pencil',
  'person-camera',
  'person-reading',
  'person-repairing',
  'person-sitting',
  'person-walking',
  'person-watering',
  'photo',
  'planet',
  'plant',
  'portrait',
  'puzzle',
  'robot',
  'rocket',
  'satellite',
  'shell',
  'speech',
  'star',
  'sun',
  'telescope',
  'terminal',
  'train',
  'tree',
  'tripod',
] as const

export type DoodleName = (typeof doodleNames)[number]

export type DoodlePlacement = {
  type: DoodleName
  x: string
  y: string
  size: number
  rotate?: number
  className?: string
}

export type EditorialDoodlePlacement = {
  id: string
  src: string
  x: string
  y: string
  width: string
  rotate: number
}
