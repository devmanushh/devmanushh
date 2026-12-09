import type { DoodleName } from '@/types/doodles'

export type ThemedChapter = {
  slug: 'learning' | 'travel' | 'lens' | 'elsewhere' | 'playground'
  number: string
  eyebrow: string
  title: string
  introduction: string
  theme: 'learning' | 'travel' | 'lens' | 'elsewhere' | 'playground'
  icon: DoodleName
  image: string
  imageAlt: string
  details: Array<{
    label: string
    title: string
    body: string
    icon: DoodleName
    href?: string
  }>
}

export const themedChapters: Record<ThemedChapter['slug'], ThemedChapter> = {
  learning: {
    slug: 'learning',
    number: '02',
    eyebrow: 'Chapter 02 / The Learning Curve',
    title: 'Questions worth keeping.',
    introduction: 'A notebook for the ideas, tools, and small breakthroughs that are slowly changing the way I think.',
    theme: 'learning',
    icon: 'book',
    image: '/images/chapters/learning-desk.png',
    imageAlt: 'An illustrated study desk with an open notebook, books, coffee, and a tiny robot bookmark.',
    details: [
      { label: '01 / Collect', title: 'Follow the useful questions.', body: 'Notes, sketches, and small experiments are where most learning begins. The aim is not to know everything quickly, but to leave a trail back to the interesting parts.', icon: 'pencil' },
      { label: '02 / Practice', title: 'Make understanding visible.', body: 'A concept stays abstract until it is tested, explained, rebuilt, or used to make something a little clearer.', icon: 'lightbulb' },
      { label: '03 / Return', title: 'Let old notes teach twice.', body: 'The first version of an idea is rarely the final one. Revisiting it with more context is part of the work.', icon: 'book' },
    ],
  },
  travel: {
    slug: 'travel',
    number: '03',
    eyebrow: 'Chapter 03 / Somewhere Else',
    title: 'A change of scenery.',
    introduction: 'Small journeys, unfamiliar streets, long windows, and the reminders that arrive when the usual route changes.',
    theme: 'travel',
    icon: 'map',
    image: '/images/chapters/travel-map.png',
    imageAlt: 'An illustrated travel map with a small train, suitcase, compass, and paper airplane.',
    details: [
      { label: 'Pack light', title: 'Leave room for the unplanned.', body: 'The best part of a trip is often the part that did not fit on the itinerary: a wrong turn, a good meal, a view from the train.', icon: 'backpack' },
      { label: 'Look closer', title: 'Every place has a rhythm.', body: 'Travel is less about collecting destinations and more about noticing how a place moves, sounds, and makes room for people.', icon: 'compass' },
      { label: 'Bring it home', title: 'Keep the small details.', body: 'Tickets, photographs, directions scribbled in a notebook—ordinary fragments make the memory feel lived in.', icon: 'airplane' },
    ],
  },
  lens: {
    slug: 'lens',
    number: '04',
    eyebrow: 'Chapter 04 / Through My Lens',
    title: 'Frame by frame.',
    introduction: 'A home for visual notes: moments worth holding onto, quiet observations, and stories that work better as images.',
    theme: 'lens',
    icon: 'camera',
    image: '/images/chapters/lens-camera.png',
    imageAlt: 'An illustrated camera, film strip, photographs, and tripod.',
    details: [
      { label: 'Observe', title: 'Ordinary things, carefully seen.', body: 'The camera is a reason to pause. Light on a wall, a familiar face, or a scene that only lasts a few seconds can become a small record of attention.', icon: 'camera' },
      { label: 'Collect', title: 'A growing visual archive.', body: 'Photographs and short films will gather here slowly, with room for the context behind each one.', icon: 'photo' },
      { label: 'Share', title: 'Stories in motion.', body: 'Vlogs and visual experiments belong here when they have something honest to say beyond the frame.', icon: 'tripod' },
    ],
  },
  elsewhere: {
    slug: 'elsewhere',
    number: '05',
    eyebrow: 'Chapter 05 / Elsewhere',
    title: 'A trail across the internet.',
    introduction: 'The places where I publish work, exchange ideas, and leave a small signal for the people who want to find it.',
    theme: 'elsewhere',
    icon: 'speech',
    image: '/images/chapters/elsewhere-terminal.png',
    imageAlt: 'An illustrated vintage terminal, envelope, books, and paper airplane connected by signal paths.',
    details: [
      { label: 'Write', title: 'Send a thoughtful hello.', body: 'For projects, useful questions, and conversations that might lead somewhere good.', icon: 'letter', href: 'mailto:devdas1907@gmail.com' },
      { label: 'Build', title: 'Follow the work in public.', body: 'Experiments, code, and the occasional half-finished idea all find their way here.', icon: 'terminal', href: 'https://github.com/devmanushh' },
      { label: 'Connect', title: 'Stay in the loop.', body: 'This page will grow with the platforms that genuinely earn a place in the journey.', icon: 'speech' },
    ],
  },
  playground: {
    slug: 'playground',
    number: '06',
    eyebrow: 'Chapter 06 / The Playground',
    title: 'Make room for strange ideas.',
    introduction: 'A lower-stakes space for prototypes, interface studies, and experiments that are allowed to be unfinished.',
    theme: 'playground',
    icon: 'rocket',
    image: '/images/chapters/playground-bench.png',
    imageAlt: 'An illustrated maker bench with a small robot, rocket, circuit board, and notebook.',
    details: [
      { label: 'Prototype', title: 'Start with a rough sketch.', body: 'A useful experiment does not need a grand launch. It only needs to teach the next version something real.', icon: 'pencil' },
      { label: 'Tinker', title: 'Test the edges of an interface.', body: 'Small interactions, playful mechanics, and details that make technology feel more human belong on the workbench.', icon: 'circuit' },
      { label: 'Release', title: 'Let ideas be a little weird.', body: 'Not every project needs to become a product. Some are worth making simply because they keep curiosity awake.', icon: 'rocket' },
    ],
  },
}
