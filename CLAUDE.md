# sysp0.com

Personal engineering site for Reza. Brand: SYSP0 ("Start at P0. Build the system.").
Full spec: `docs/structure.md`. Content lives in `content/` (JSON + MDX), never hardcoded in components.

## Stack
Next.js 16 App Router + TypeScript, static export (`output: 'export'`), Tailwind v4, MDX, Zod, Shiki. Deploy: Cloudflare Pages (static `out/`).

## Commands
- `npm run dev` / `npm run build` / `npm run lint` / `npx playwright test`

## Rules
- Routes are concepts, not folders: `/`, `/me`, `/sys/me`, `/lab`, `/lab/[slug]`, `/log`, `/log/[slug]`, `/skills` (Ganjnameh, the second-brain plugin) and `/skills/[skill]`, one page for each of its skills. Their text is in `content/skills.json` and `content/fa/skills.json`; a skill needs a shape in `SkillGlyph` too. Both kinds of page are built from one frame, `.panel` (white, lilac, peach or dark, 28px corners, 20px apart), and from `Chat`, where Sara, a made-up potter, uses the skill. Never add `/about`, `/blog`, `/projects`.
- Nav items show a title and its path (`/me /sys/me /lab /log /skills`).
- Two actions only (`CdLink`): a flat orange block with a few words, and a plain link with an orange underline. No icon, no arrow in a box, no shadow under a button: the owner called that look machine-made. On English pages the command (`cd /sys/me`) shows on hover. The one icon button is copy, on a `CommandBlock`: the usual two squares, a tick once it is copied.
- Every page shows its path at the top via `<PathBar>` (e.g. `sysp0.com/sys/me`).
- `/sys/me` is the stack building itself beside the story: `JourneyMap` stays in the window, `FollowChapters` tells it which chapter is read (`--at`), and what a layer is about stands on it (`LayerScene`). Below 1200px, without JavaScript and with reduced motion the stack is simply complete. "What changed" is the largest text of each layer, and the part between `|bars|` stands on the orange block; that part alone is also the layer's line on the home page, so it must make sense by itself.
- `/sys/me` is for somebody outside software too: the sentences say what a thing does, and the names of tools stand apart in `stack`. `plain` says the layer's name again in everyday words. A company has a logo in `public/companies/` and an entry in `companies`.
- Every statement on `/me` has a drawing of what it says (`MeScene`, in the order of the texts). The photo stands on an orange block, on `/me` and on the home page (`Portrait`).
- Colors only from tokens (`content/brand.json` → `globals.css @theme`): carbon #191970, orange #FB5607, orange-ink #B63C00 (orange text on cream), cream #F6F5F2 (page bg), ink #10102C, muted #626278, line #DEDEE8.
- The site has one picture: the stack (`LayerStack`). P0 is the orange base and every layer stands on the one before it. The headline's P0, the 404 page (one layer missing) and the lab's block drawings come from the same shapes in `src/lib/iso.ts`. So do the icons of the skills: blocks that show what the skill does, on a tile in the colour of its group.
- Header, path line and footer have one stylesheet, `src/styles/chrome.css`, used by Next.js and by the Docusaurus blog. Change them there. Every page sits in `.sysp0-frame` and starts with `PageHead`.
- Fonts: JetBrains Mono (paths, labels, nav, buttons, wordmark), Space Grotesk (headings), Inter (body).
- Wordmark: SYS carbon (white on dark) + P0 orange. Logo root circle is always orange.
- Avoid (owner dislikes): boxed arrows and 3D shadows on buttons, small labels above headings, pulsing dots, dotted grids, big background circles, light-themed terminals, pure black next to light colors, the word `me` after a shell prompt.
- Site copy is English and Persian (`/fa`, RTL, Vazirmatn). A lab entry is `content/lab/<slug>.mdx` with `summaryFa`, and its Persian text is `content/fa/lab/<slug>.mdx`; a new `status` needs its word in both `site.json` files. Only the language switch leads to the other language, and `test:locales` checks it. Check both, on a phone too.
- The voice is Reza's own: a story with a real scene or number in every part, warm and professional, never cute and never an advert. Persian is conversational («یه»، «رو»، «می‌شه») with «ها» unbroken, «هٔ» for ezafe and Persian digits, except in versions and code. Read a new Persian text as a stranger would: «سیستمش رو بالا میاره» meant one thing to an engineer and another to everybody else.
- On a Persian page the Persian words stand on the right and the English marks beside them, a path like `/sys/me` or a tag like `#p4`, on the left: on the cards, beside the stack, in the chapter heads and on the error page.
- Do not use `:dir()` in CSS: the build rewrites it by language and mirrors English parts of Persian pages; use `[dir="rtl"]`.
- Entries with `placeholder: true` are hidden in production builds.
- Mobile-first responsive; desktop reference width 1440 with 80px gutters.
- Make small, comparable changes; keep the previous good version when exploring alternatives.

@AGENTS.md
