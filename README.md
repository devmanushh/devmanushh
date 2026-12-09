# A Life in Progress

A lightweight personal archive built with Next.js, TypeScript, CSS, and inline SVG.

## Project structure

```text
src/
  app/                         Route entry points and global styles
  components/
    illustrations/             Shared doodles and character artwork
    layout/                    Persistent header and floating dock
  data/                        Editable site copy, chapter config, and doodle placement
  features/
    home/
      chapters/                Railway, orbit, and chapter navigation
      sections/                Home content sections
      visuals/                 Home scene-level illustration components
  types/                       Shared TypeScript types

public/images/
  editorial/                   Small editorial doodle assets
  profile/                     Profile and avatar art
  scenes/                      Full-width illustration assets
```

Edit page copy, links, and footer text in `src/data/site.ts`. Chapter labels and orbit positions live in `src/data/chapters.ts`; editorial doodle placement lives in `src/data/doodles.ts`.

## Local development

```bash
npm run dev
```
