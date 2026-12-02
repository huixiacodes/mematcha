# mematcha — Evelyn Hui's portfolio

Built with **Next.js 16**, **Tailwind CSS 4**, **GSAP**, **Lenis**, and the **Staggered Menu**, **Gooey Nav** and **Scroll Stack** components from [React Bits](https://reactbits.dev).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm install` again after every `git pull`, because packages sometimes change.

## Sections

- **Hero**: a "Creative Tech / Builder" headline with your cut-out photo layered in front. The letters rise in on load, and the two lines slide apart as you scroll.
- **About** (deep navy panel that slides over the hero): the Maxis Scholar line, "I build with creativity.", a rounded **PLAY REEL** block that grows as you scroll, and a statement whose words light up one by one.
- **Recent works**: Scroll Stack cards that pin and stack.
- **Contact**: "Let's work / together" with your round photo, and your email.
- **Navigation**: Staggered Menu (top right), a light-blue Contact button, and the Gooey Nav pill at the bottom.

## Make it yours: `src/data/content.ts`

| What | Field |
| --- | --- |
| Showreel video | put `reel.mp4` in `/public` and set `about.reel = "/reel.mp4"` |
| Projects | `works`; set `image: "/works/x.jpg"` for screenshots |
| LinkedIn / GitHub | `profile.links` |
| Colours | `src/app/globals.css`: `--color-plum` (panels), `--color-lilac-300` (light-blue accent) |
