# mematcha — Evelyn Hui's portfolio

A quiet, workbench-style portfolio built with **Next.js 16**, **Tailwind CSS 4**, **GSAP** and **React Three Fiber**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Sections

- **Hero**: grid-paper background, the oval portrait (your photo, or the 3D avatar sipping matcha), large grey tool names gliding behind it, a short bio, and four stats with line icons
- **/about**: the statement plus a hardware-style control panel. Its four dials can be dragged (AI · Product Design · Data Science · Product Strategy). Below them are a wave graph of focus areas and tool tiles.
- **Work**: a numbered project index, then case studies with text on the left and an image card on the right
- **/experiments**: a grid board with draggable polaroids
- **/new_project**: drag the pill slider to reveal your email

## Make it yours

Everything is in **`src/data/content.ts`**:

| What | Field |
| --- | --- |
| Photo in the oval (instead of the 3D avatar) | `profile.portrait = "/portrait.jpg"` (put the file in `/public`) |
| LinkedIn / GitHub links | `profile.links` |
| Projects (title, years, text, link, image) | `projects` |
| Polaroid photos | `experiments.polaroids` |
| Tool icons | `about.tools` / `about.building` ([simpleicons.org](https://simpleicons.org) names; add new ones to `ICONS` in `About.tsx`) |
