# marwan-shamel1 · portfolio v3

My portfolio, live at **https://marwan-portfolio-3.vercel.app**. One dark page with a
scroll-driven intro, a portrait that reveals a machine behind the photo, and a Work
section whose cards carry real screens of the projects, one of them playable in place.

## Stack

- Next.js 15 (App Router) and React 19, TypeScript
- GSAP for the intro and the scroll timelines
- One stylesheet, `app/globals.css`, using custom properties and no CSS framework
- Canvas 2D for the portrait and the section backdrop
- Montserrat as the display face, crimson `#dc143c` on ink `#14161a` and paper `#ffffff`

## Run it

Needs Node 18 or newer.

```bash
npm install
npm run dev
```

The dev server is on http://localhost:3000.

```bash
npm run build
npm start
```

## Where the content lives

Everything the page says is in `lib/content.ts`: the hero and about copy, the six
projects, the smaller builds, experience, education, skills and contact details.
Each project entry holds its own text, links, spec and its `image` from
`public/work/`. To change a project, edit its entry; to use a new screenshot, drop
the file into `public/work/` and point `image` at it.

## Layout

```
app/            layout, page, metadata, global styles
components/     Nav, Hero, About, Work, WorkEmbed, Skills, Experience, Education, Contact
lib/content.ts  all copy and project data
public/         portrait, artwork, and the work/*.jpg project captures
```

## The Work cards

Every card shows a real capture: a deployed project at 1440x900, or a real local run
of one that is not deployed. Nothing is a mock-up, and a project that cannot be shown
honestly gets a typographic panel instead of a screenshot.

Two fields change how a card behaves. `fit: "contain"` letterboxes a capture that is
not 16:10 inside the frame instead of cropping it. `embed` makes a card playable: the
card keeps the capture as a poster and opens the live app in a player over the page,
which is how the cubic player works.

## Deploy

Vercel, production branch `main`, no environment variables. Pushing to `main` deploys.
