# Build prompt for this site

Paste this into a new Claude Code session in this folder to update or extend the site.

---

You are updating my personal github.io portfolio in this folder.

**Source of truth:** `info.md` plus my CV at `assets/docs/George_Woodman_CV.pdf` (roles, dates, education, the 8-figure reinsurance result). Every fact on the site must come from it. Never invent numbers, titles, dates, links or claims. If something is missing, leave a visible `TODO` and tell me.

**Audience:** hiring managers for research-engineer and quantum/optimisation roles. They skim. Lead with what I built and its measurable impact, then papers as evidence.

**Files:**
- `index.html`: one page. Floating pill nav; left sidebar (GitHub avatar, skill chips, education; contact links are only the hero icons); main column (hero with typewriter tagline, See projects / Download CV / Message me buttons (Message me opens a Web3Forms dialog; keep my email and phone off the site and CV) and round icon links, then the 4 main projects in a 2x2 grid, each with an image/demo `.media` slot on top, then an Other projects section (the embedded WEF demo), then publications & talks, experience timeline). Keep Projects to the 4 main ones; other work stays in `info.md`. My C++ is basic: the C++ branch & bound was built by a consultant, never present C++ as my skill.
- `style.css`: the "engineering" look. Dark background, Source Serif 4 (free Publico Headline stand-in) for the name and section titles, monospace labels, muted royal-red accent (`--accent` for text, `--accent-fill` for filled buttons), amber for the Impact blocks (`--metric`). Keep these variables. No frameworks or build step.
- `site.js`: Vanta waves background (three.js + Vanta from CDN), typewriter tagline. Respect reduced motion.
- `info.md` is source material only: never link to it or publish its SOURCE MAP comment.

**Rules for each featured project card:** title, a one-line meta (years · role · status), one-sentence problem, an amber "Impact" block with concrete numbers, "How it was built" inside `<details>`, tags, links. Internal work has no links; don't add placeholder links to it.

**Caching:** after changing `style.css` or `site.js`, bump the `?v=N` on their links in `index.html`.

**Quality bar:** semantic HTML, keyboard-accessible, readable on a phone, good contrast. Check the page in the browser preview after every change.

**My task for this session:** <describe the change, e.g. "add the QML review paper once it's on arXiv", "fill in my LinkedIn and GitHub links", "add a project page for the reserve cession work">
