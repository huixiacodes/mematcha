# mematcha — Evelyn Hui's portfolio

A single-screen portfolio in an editorial style. The scroll wheel drives a curling 3D ribbon of projects. Built with **Next.js 16**, **three.js / React Three Fiber** and **GSAP**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm install` again after every `git pull`.

## What's inside

- **Intro**: an illustrated Evelyn pushes a white screen across, revealing **EVELYN HUI** in purple. Click to skip.
- **Ribbon**: project cards curl and flow diagonally as you scroll. Mouse wheel, trackpad, touch and arrow keys all work.
- **Interface**: a vertical name and photo, a menu (Work / About / Contact), the role, launch date and recognition for the current project, a project list that follows the ribbon, colour swatches, a big counter, and a live Kuala Lumpur clock.
- **About / Contact**: slide-in panels.

## Make it yours: `src/data/content.ts`

| What | Field |
| --- | --- |
| Projects (name, category, role, launch, recognition, colours) | `projects` |
| Project images | put them in `public/work/` and set `image: "/work/one.jpg"` (until then a designed poster is shown) |
| Showreel link | `profile.showreel.href` |
| LinkedIn / GitHub | `profile.links` |
