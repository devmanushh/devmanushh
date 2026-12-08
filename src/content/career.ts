export const career = {
  eyebrow: 'Chapter 01 / Work & Career',
  title: 'The things I build.',
  introduction:
    'A working archive of systems, experiments, and the thinking that shapes them. This chapter is intentionally being assembled with care rather than filled with borrowed claims.',
  sections: [
    {
      index: '01',
      title: 'Professional journey',
      body: 'A considered timeline of roles, responsibilities, and lessons will live here once each entry is ready to be shared.',
    },
    {
      index: '02',
      title: 'Selected work',
      body: 'Case studies will focus on the real problem, the constraints, the decisions made, and what changed as a result.',
    },
    {
      index: '03',
      title: 'Engineering notebook',
      body: 'Architecture sketches, technical notes, and small experiments will make the process as visible as the outcome.',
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
