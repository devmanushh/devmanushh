export const career = {
  eyebrow: 'Chapter 01 / Work & Career',
  title: 'The things I build.',
  introduction:
    'A working archive of systems, experiments, and the thinking that shapes them—from small browser tools to multi-service applications.',
  githubUrl: 'https://github.com/devmanushh',
  projects: [
    {
      title: 'Veltrix',
      kind: 'Trading-platform monorepo',
      body: 'A TypeScript project split into a Next.js web client, Express API, matching engine, shared packages, and Docker-backed local development.',
      href: 'https://github.com/devmanushh/veltrixxx',
      doodle: 'circuit',
    },
    {
      title: 'QuickGPT',
      kind: 'Browser productivity tool',
      body: 'A client-server browser widget with draggable and resizable controls, context-menu actions, and an Express service for AI requests.',
      href: 'https://github.com/devmanushh/QuickGPT',
      doodle: 'speech',
    },
    {
      title: 'QuickShow',
      kind: 'Client-server experiment',
      body: 'A JavaScript project with separate client and server workspaces, built as an early step toward shipping interactive web experiences.',
      href: 'https://github.com/devmanushh/QuickShow',
      doodle: 'rocket',
    },
  ],
  sections: [
    {
      index: '01',
      title: 'Professional journey',
      body: 'I am drawn to work where an idea needs both a useful interface and the systems behind it: the small details people touch and the architecture that makes them dependable.',
    },
    {
      index: '02',
      title: 'Selected work',
      body: 'The work spans browser tools, client-server applications, and a multi-service trading-platform experiment—each one a chance to turn an unclear problem into a usable system.',
    },
    {
      index: '03',
      title: 'Engineering notebook',
      body: 'I keep returning to the same practice: sketch the system, build a small version, learn from the edges, and make the next pass clearer.',
    },
  ],
  principles: {
    eyebrow: 'A working philosophy',
    title: 'Make the useful thing. Then make it clear.',
    items: [
      'Start with the human problem, not the tool.',
      'Prefer a small, dependable system to a complicated one.',
      'Leave a trail of decisions for the next person.',
    ],
  },
} as const
