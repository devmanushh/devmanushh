export const site = {
  name: 'DEVMANUSH',
  title: 'A Life in Progress',
  metadata: {
    title: 'A Life in Progress — DEVMANUSH',
    description:
      'An evolving personal archive of things built, ideas explored, and stories worth remembering.',
  },
  hero: {
    eyebrow: 'A personal archive',
    introduction:
      'Engineer by curiosity. Builder by choice. Explorer by nature.',
    body: 'This is a small corner of the internet for things I build, ideas I explore, and stories worth remembering.',
    characterAlt: 'An editorial cartoon character with glasses and an olive shirt.',
    characterCaption: 'a little self-portrait, in ink',
  },
  blog: {
    eyebrow: 'From the notebook',
    title: 'A few notes from the middle of things.',
    introduction:
      'Small reflections on making, learning, and paying attention to the details along the way.',
    entries: [
      {
        kind: 'On making',
        title: 'Build slowly enough to notice the details.',
        body: 'The work gets more interesting when there is room to pause, look again, and follow the tiny questions that appear at the edges. I am learning that a useful first version does not need to be loud or perfect; it only needs to leave enough space for the next better idea. The details that feel small at the beginning often become the parts people remember.',
      },
      {
        kind: 'On learning',
        title: 'An unfinished idea can still be useful.',
        body: 'Not every thought needs to become a finished project. Some simply make the next question a little better. I keep sketches, half-written notes, tiny experiments, and curious links because they make a quiet map of what I am trying to understand. Even when an idea goes nowhere, it usually leaves something worth carrying forward.',
      },
      {
        kind: 'On keeping notes',
        title: 'The margins hold more than the headline.',
        body: 'A sketch, a link, or a sentence saved at the right moment can become the thread that leads somewhere unexpected. Notes let ordinary moments stay visible long enough to become useful: a good question from a conversation, a small design detail, an observation from a walk. This corner of the internet is my way of giving those fragments a place to meet.',
      },
    ],
  },
  playground: {
    eyebrow: 'The playground',
    introduction:
      'A growing collection of small ideas, interface studies, and side quests that are teaching me something new.',
    items: [
      {
        label: 'Tiny interfaces',
        title: 'Making the useful feel a little more human.',
        body: 'Short explorations in interaction, motion, and the tiny details that make a screen feel considered.',
        doodle: 'terminal',
      },
      {
        label: 'Little systems',
        title: 'Tools for collecting loose thoughts.',
        body: 'Experiments with notes, habits, and simple ways of keeping curiosity close at hand.',
        doodle: 'circuit',
      },
      {
        label: 'In the margins',
        title: 'Playful ideas without a deadline.',
        body: 'Sketches, small prototypes, and the occasional strange thought that deserves a place to grow.',
        doodle: 'rocket',
      },
    ],
  },
  contact: {
    eyebrow: 'Elsewhere',
    handleNote: 'Socials & other handles — the small corners where I leave a trail.',
    links: [
      {
        label: 'Email',
        value: 'devdas1907@gmail.com',
        href: 'mailto:devdas1907@gmail.com',
        doodle: 'letter',
        note: 'for projects, questions, and a thoughtful hello',
      },
      {
        label: 'GitHub',
        value: '@devmanushh',
        href: 'https://github.com/devmanushh',
        doodle: 'terminal',
        note: 'for the things I am building in public',
      },
    ],
  },
  now: {
    eyebrow: 'Currently',
    body: 'Right now, I am making room for slow, curious work: ideas worth following, things worth improving, and ordinary moments worth keeping. The direction is still taking shape, but that is part of the point—I am paying attention as I go.',
  },
  note: {
    title: 'A personal note',
    body: 'Truthfully, I am still figuring things out. Some weeks I make real progress; some weeks I lose the thread, take a walk, and come back with a clearer head. This space is for those in-between bits too: the small wins, the unfinished ideas, and the people and moments that keep me moving.',
    signature: 'Still becoming',
  },
  discoveries: {
    label: 'Small discoveries',
    toastLabel: 'A small discovery',
    dismissToast: 'Dismiss discovery',
    door: 'Open the little door',
    doorOpen: 'Close the little door',
    doorMessage: 'The experimental playground is still being assembled. A few useful curiosities will appear here when they are ready to be explored.',
    notes: [
      'Every big idea starts as a small note in the margin.',
      'Good systems leave room for curiosity.',
      'The interesting part is usually just off the obvious path.',
    ],
    day: 'The little universe is in daylight.',
    night: 'The little universe is under the moon.',
  },
  footer: 'Made for meaningful opportunities, thoughtful conversations, and whatever comes next.',
  signatureHeader: {
    firstName: 'dev',
    surname: 'manushh',
    annotation: 'building little worlds, one note at a time.',
    descriptor: 'A personal corner of the internet',
    avatarLabel: 'Say hello to the illustrated character',
    avatarGreeting: 'oh, hello!',
    dragLabel: 'Draggable signature navigation. It returns to its original place when released.',
    dragSound: 'ouch',
  },
  navigation: {
    label: 'Where would you like to go?',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    message: 'Open a message',
    messageTitle: 'A little message',
    messageBody: 'A direct way to say hello will live here when the contact details are ready to share.',
    messageClose: 'Close message',
    items: [
      { label: 'Home', href: '/' },
      { label: 'The Chapters', href: '/#chapters' },
      { label: 'Work & Career', href: '/career' },
      { label: 'Currently', href: '/#now' },
      { label: 'A personal note', href: '/#note' },
    ],
  },
} as const
