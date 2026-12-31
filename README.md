# Pranjal Upadhyay's portfolio

A single static page built with Next.js, Tailwind CSS and TypeScript. Live at https://portfolio-ewte.vercel.app.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Check changes with `npm run lint` and `npm run build`.

## Change it

- **Text, jobs, projects and links:** `src/content.ts`. Keep at most four jobs and four projects, because the hand counts them on its fingers.
- **Résumé:** replace `public/resume.pdf`.
- **Colours and layout:** `src/app/globals.css`.
- **Hand poses:** `src/lib/hand.ts`. `src/components/GuideHand.tsx` moves the hand as the page scrolls.
