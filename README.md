# Max Global Tech

The digital experience platform of Max Global Tech and Engr. Maxwell Akanju.

All seven experiences are live.

Terminal commands live in `src/features/terminal/commands.ts`. They read from the same data files as the homepage, so content only has to be changed once.

Quiz questions live in `src/data/quiz.ts`. Add as many as you like, each round picks eight at random.

The universe is built from the expertise and project data. `related` links skills to each other, and a project orbits the first skill in its `skills` list.

The workspace desk is drawn in `src/features/workspace/desk.tsx`, and the text about computer parts and fault finding is in `objects.ts` beside it.

The journey story lives in `src/data/journey.ts`. To replace a chapter drawing with a photo, put the file in `public/journey/` and set `photo` on that chapter. Update the internship step when it ends.

The AI Twin is not a language model. `src/features/ai-twin/answers.ts` matches each question to facts in the data files, and says so when it has no answer. New projects are picked up automatically. To teach it a new subject, add an entry with the words that should lead to it.

## Setup

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Starts the development server               |
| `npm run build`     | Creates the production build                |
| `npm run start`     | Serves the production build                 |
| `npm run lint`      | Runs ESLint                                 |
| `npm run typecheck` | Generates route types, then runs TypeScript |

## Editing content

| To change                       | Edit                             |
| ------------------------------- | -------------------------------- |
| Brand name, tagline, navigation | `src/config/site.ts`             |
| Projects                        | `src/data/projects.ts`           |
| Expertise                       | `src/data/expertise.ts`          |
| Experience names and descriptions | `src/data/experiences.ts`       |
| WhatsApp, email, social links   | `src/data/contact.ts`            |
| Headline, about sentence, SEO text | `src/config/site.ts`       |
| Rest of the About section       | `src/components/sections/about.tsx` |
| Colours and shared styles       | `src/app/globals.css`            |

**Contact links.** `src/data/contact.ts` feeds both the contact section and the footer icons.

**Project images.** Put the file in `public/projects/` and set `image: "/projects/name.jpg"`. Until then the project shows its illustrated cover. Set `href` only when there is a real page to visit, and `status` to "Completed" only when the project is.

**Portrait.** Replace `src/assets/maxwell-akanju.jpg`. The gold lines in the hero are traced from the cracks in this particular photo. With a different photo, retrace or remove the `seams` in `src/components/effects/wall-seams.tsx`, and adjust the crop in `about.tsx`.

## Structure

```text
src/
  app/                  Routes, metadata, sitemap, error and 404 pages
  assets/               Images imported by components
  components/
    effects/            Particles, traced seams, scroll reveals
    layout/             Header and footer
    sections/           Homepage sections
    ui/                 Buttons and brand mark
  config/               Site-wide settings
  data/                 Editable content
  features/             One folder per experience
  hooks/  lib/  types/  Shared code
```

## Deploying to Vercel

Import the repository in Vercel. The default Next.js settings work.

Set `NEXT_PUBLIC_SITE_URL` to the full address of the site (for example `https://example.com`) so that share previews, canonical links and the sitemap use the right domain. If it is not set, Vercel's production domain is used.
