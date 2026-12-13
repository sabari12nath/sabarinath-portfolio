# Sabarinath PS — Portfolio

A cinematic, responsive portfolio starter built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize before publishing

1. Replace the placeholder email `hello@sabarinath.design` in `components/Portfolio.tsx` with your real contact email.
2. Add your real screenshots and graphic work to `public/work/`.
3. Replace the designed project cover visuals with screenshots from the actual projects as they become available. The current abstract project covers are original CSS compositions, not claims about the final product UI.
4. Add your actual social links (LinkedIn, GitHub, Behance, Instagram) in the contact section.
5. Review project descriptions and dates for accuracy before publishing.

## Artwork folders

Put exported images in `public/work/`. Use descriptive filenames, for example:

- `naazsports-homepage.webp`
- `nfc-nexus-app-screen.png`
- `zalont-landing-page.webp`
- `poster-event-name.jpg`

The visual-design gallery is intentionally an honest placeholder until your real artwork is added. No stock images are presented as your work. To add artwork, edit the Visual Design section in `components/Portfolio.tsx` and reference files from `/work/...`.

## Deployment

Push this folder to a GitHub repository and import it into Vercel. The project uses standard Next.js build settings.
