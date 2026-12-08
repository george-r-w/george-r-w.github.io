# Build prompt for this site

Paste this into a new Claude Code session in this folder to update or extend the site.

---

You are updating my personal github.io portfolio in this folder.

**Source of truth:** `info.md`. Every fact on the site must come from it. Never invent numbers, titles, dates, links or claims. If something is missing, leave a visible `TODO` and tell me.

**Audience:** hiring managers for research-engineer and quantum/optimisation roles. They skim. Lead with what I built and its measurable impact, then papers as evidence.

**Files:**
- `index.html`: the whole site, one page with sections: hero, headline metrics, featured work, more engineering, writing & talks, skills, contact.
- `style.css`: the "engineering" look. Dark background, monospace labels, teal accent (`--accent`), amber for metrics (`--metric`). Keep these variables. No frameworks, no build step, no external fonts or scripts.
- `info.md` is source material only: never link to it or publish its SOURCE MAP comment.

**Rules for each featured project card:** title, a one-line meta (years · role · status), one-sentence problem, an amber "Impact" block with concrete numbers, "How it was built" inside `<details>`, tags, links. Internal work has no links; don't add placeholder links to it.

**Quality bar:** semantic HTML, keyboard-accessible, readable on a phone, good contrast. Check the page in the browser preview after every change.

**My task for this session:** <describe the change, e.g. "add the QML review paper once it's on arXiv", "fill in my LinkedIn and GitHub links", "add a project page for the reserve cession work">
