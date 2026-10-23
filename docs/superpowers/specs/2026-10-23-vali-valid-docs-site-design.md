# vali-valid-docs — Documentation Site Design

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development
> (recommended) or superpowers:executing-plans to implement this spec's plan task-by-task.

**Goal:** Build a public, bilingual (en/es) Docusaurus documentation site for the vali-valid
ecosystem (core engine + 4 frontend adapters + 6 server adapters), replacing the stale v3
reference site at vali-valid-docs.netlify.app, with every page reachable at a stable, predictable
URL so each sibling repo's README can link directly into the right page.

**Architecture:** Docusaurus v3 (classic preset, TypeScript config) in a new standalone repo
(`github.com/UBF21/vali-valid-docs`, cloned locally to
`C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Docs`, currently empty). Content is **ported**
(not regenerated) from the `docs/guides/{en,es}/*.md` and `docs/api/{en,es}/*.md` already written
and merged into each of the 5 source repos this session — re-homed into Docusaurus's
`docs/`/`i18n/es/docusaurus-plugin-content-docs/current/` structure, re-linked, and lightly edited
only where a path/filename changes. A custom homepage (React component, not a doc page) replicates
and modernizes the reference site's layout with real v4.7.4 content. Sandboxes/live examples are
explicitly OUT OF SCOPE for this spec (deferred — the ecosystem isn't published to npm yet, which
sandboxes would need).

**Tech Stack:** Docusaurus 3.x, TypeScript, React (for the custom homepage + any swizzled
components), MDX, Netlify (deploy target, `netlify.toml`).

**Spec:** This document is the spec (no separate upstream spec — brainstormed directly with the
user in-session, per `superpowers:brainstorming`'s architectural path).

## Global Constraints

- Default locale `en`, secondary locale `es` — Docusaurus's built-in i18n plugin, not a hand-rolled
  solution.
- No content is invented: every claim, signature, and code sample in every migrated page must
  trace back to the already-written source material (`docs/guides`/`docs/api` in the 5 repos) or,
  where the homepage needs net-new copy, to the actual current source code (confirmed via
  `Read`/`Grep` against `src/`, not assumed from memory).
- Homepage replicates the REFERENCE SITE'S LAYOUT (hero, stat bar, 3-step quickstart, numbered
  feature grid, "Explore the docs" cards, final CTA, EN/ES + theme toggle, npm badge) but with
  current v4.7.4 content — no v3 API (`rule()`/`ValiValid` class/array-config validations)
  anywhere on the new site.
- Sandboxes/StackBlitz embeds: explicitly deferred. Do not build iframe embeds, `/examples`
  runnable projects, or any `<Sandbox>` MDX component in this round. A single placeholder
  `docs/examples/index.md` page may note "coming soon" — nothing more elaborate.
- Every page must resolve to a stable, memorable URL (see URL Scheme below) — this is the single
  hard requirement driving the whole information architecture, since the explicit purpose of this
  round is "generate the URLs so each repo's README can link into them."
- Do not publish to npm, push to GitHub, or configure the live Netlify project's repo connection
  as part of this work — local build + local verification (`npm run build`, `npm run serve`) is
  the acceptance bar. Pushing/deploying is a separate, explicit future step.

---

## 1. Repo & Tooling Setup

- Scaffold with `npx create-docusaurus@latest . classic --typescript` inside
  `Vali-Valid-Docs` (already cloned, empty except `.git`).
- `docusaurus.config.ts`: site title "Vali-Valid", tagline "Schema validation for TypeScript —
  React, Vue, Svelte, Angular & 6 server frameworks", `url`
  `https://vali-valid-docs.netlify.app` (confirmed — this is the live Netlify site this repo
  deploys to), `favicon`, dark-mode-default theme config (`colorMode:
  { defaultMode: 'dark', respectPrefersColorScheme: true }` — matches the reference site's dark
  terminal aesthetic), `i18n: { defaultLocale: 'en', locales: ['en', 'es'] }`.
  - `markdown.mermaid` NOT enabled — no project rule needs it here, keep deps minimal.
- `netlify.toml` at repo root: `[build] command = "npm run build"`, `publish = "build"`,
  `NODE_VERSION` pinned to match the other repos' engines (`>=18`, check each repo's
  `package.json` `engines` field for the real floor before hardcoding).
- `package.json` name `vali-valid-docs`, private (not published).

## 2. Information Architecture & URL Scheme

Docusaurus's default docs routing is `/docs/<sidebar-id>` (and `/es/docs/<sidebar-id>` for the
Spanish locale, applied automatically by the i18n plugin — no manual `/es/` path building
needed). Sidebar IDs (and therefore URLs) are **fixed and namespaced by package**, so a sibling
repo's README can hardcode a stable link:

```
/docs/getting-started

/docs/core/guides/quickstart
/docs/core/guides/core-concepts
/docs/core/guides/migration-from-zod
/docs/core/guides/rulesets
/docs/core/guides/severity
/docs/core/guides/dates-and-timezones
/docs/core/guides/problem-details
/docs/core/guides/i18n
/docs/core/guides/server-adapters
/docs/core/guides/forms-and-frontend-adapters
/docs/core/api/primitives
/docs/core/api/collections
/docs/core/api/composition
/docs/core/api/modifiers
/docs/core/api/file-and-image
/docs/core/api/form-controller
/docs/core/api/server-adapters
/docs/core/api/i18n-and-config

/docs/adapters/react/guides/quickstart
/docs/adapters/react/guides/async-validation
/docs/adapters/react/guides/rulesets-wizards
/docs/adapters/react/guides/warnings
/docs/adapters/react/guides/array-fields
/docs/adapters/react/api/use-vali-valid

/docs/adapters/vue/guides/...        (same 5 guide slugs as react)
/docs/adapters/vue/api/use-vali-valid

/docs/adapters/svelte/guides/quickstart
/docs/adapters/svelte/guides/stores-vs-runes
/docs/adapters/svelte/guides/async-validation
/docs/adapters/svelte/guides/rulesets-wizards
/docs/adapters/svelte/guides/warnings
/docs/adapters/svelte/guides/array-fields
/docs/adapters/svelte/api/create-vali-valid
/docs/adapters/svelte/api/use-vali-valid-svelte

/docs/adapters/angular/guides/quickstart
/docs/adapters/angular/guides/architecture
/docs/adapters/angular/guides/rulesets-wizards
/docs/adapters/angular/guides/warnings
/docs/adapters/angular/guides/nested-forms-and-arrays
/docs/adapters/angular/guides/array-fields
/docs/adapters/angular/api/to-validator-functions
/docs/adapters/angular/api/to-form-group
/docs/adapters/angular/api/helpers

/docs/examples   (single "coming soon" placeholder page, per Global Constraints)
```

Spanish mirrors every path 1:1 under `/es/docs/...` via the i18n plugin — content lives in
`i18n/es/docusaurus-plugin-content-docs/current/<same-relative-path>.md`, translated from the
already-written `docs/guides/es/`/`docs/api/es/` source material in each repo.

**Sidebar structure** (`sidebars.ts`), top-level categories in this order: Getting Started → Core
→ Adapters (nested category per framework) → Examples. "Server Adapters" is NOT a separate
top-level category — it's the two existing Core pages (`core/guides/server-adapters`,
`core/api/server-adapters`), since the 6 server adapters live inside the core `vali-valid` package
(`vali-valid/server/<name>`), not as separate npm packages like the 4 frontend adapters.

## 3. Content Migration

One task per source repo (5 total), each reading that repo's `docs/guides/{en,es}/*.md` and
`docs/api/{en,es}/*.md` (already real, already verified against source code this session — see
each repo's own git history) and placing them at the fixed paths from Section 2, with these
transformations ONLY (no rewriting of substance):

- Add Docusaurus front matter (`---\nsidebar_position: N\ntitle: "..."\n---`) to every file —
  derive `title` from the file's own first `#` heading, `sidebar_position` from the order already
  implied by the source repo's own guide/api list (see each repo's README "Documentation" section
  for the intended reading order).
- Rewrite internal cross-links: a guide that linked to `../../../README.md` or a sibling guide via
  a relative path now links via the new fixed Docusaurus path (Section 2) instead.
- Code samples, prose, and technical claims are copied VERBATIM — this step is relocation +
  linking, not a rewrite. If a migrating task notices a factual error while relocating a file, fix
  it in place and note it in the task's completion report (same rigor as the original docs-writing
  round), but do not do open-ended editing beyond that.
- The `README.md`/`README.es.md` files themselves are NOT ported into the docs site — they stay in
  each source repo as the npm-package landing page. The docs site's own `/docs/getting-started`
  page is new copy (see Section 5) that orients a reader across the whole ecosystem, something no
  single repo's README does today.

## 4. Homepage

`src/pages/index.tsx` (swizzled/custom, not a generated doc), composed of these sections, each a
small child component under `src/components/HomepageSections/`:

1. **Hero** — gradient "V" logo mark, version/stat pill ("v4.7.4 · 60+ validators · 0 deps"),
   title "Vali-Valid", tagline (from the core README's tagline), framework badge row (React, Vue,
   Svelte, Angular, Node — linking to `/docs/adapters/<name>/...` or `/docs/core/guides/server-adapters`
   for Node), two CTA buttons ("Get Started" → `/docs/getting-started`, "npm package" → external
   link to `npmjs.com/package/vali-valid`), an `npm install vali-valid` copy-box, and a
   syntax-highlighted code panel showing a REAL v4 snippet (port the core README's quick-start
   example, not the old v3 `rule()`/`useValiValid` sample from the reference site).
2. **Stat bar** — four numbers pulled from verified fact, not guessed: validator count (grep
   `src/registry/rule-registry.ts` or count exported validator factories in the core repo's
   `src/index.ts`), locale count (5: en/es/pt/fr/de), adapter count (4 frontend + 6 backend, state
   both), "0 dependencies".
3. **3-step quickstart** — Install → Define a schema → Validate, each with a short real code
   snippet (reuse the core guide's quickstart code).
4. **Feature grid** — numbered cards (reference site had 10), each title+description+icon, sourced
   from the REAL v4.7.4 differentiators documented this session: Severity, RuleSets, Timezone-aware
   dates, RFC 7807 ProblemDetails, i18n (5 locales + DisplayNameResolver), zero deps, async
   validation safety (epoch/staleness guard — mention at the FormController level, framework-
   agnostic), framework-agnostic core + 4 first-party adapters, nested object/array schema
   composition, 6 first-party server adapters. Exactly 10 cards, matching the reference site's
   grid density.
5. **"Explore the docs" cards** — one card per top-level sidebar category (Getting Started, Core,
   React, Vue, Svelte, Angular), each linking to that category's first page.
6. **Final CTA band** — "Ready to validate?" + one-liner + "Get Started" button, same tone as the
   reference site's closing section.

Top bar (part of the custom navbar, `docusaurus.config.ts` `themeConfig.navbar`): logo, EN/ES
locale dropdown (Docusaurus's built-in `type: 'localeDropdown'` navbar item), dark/light toggle
(`colorModeConfig`, built-in), an "npm →" link styled as a pill button pointing to
`npmjs.com/package/vali-valid`.

## 5. New Copy (not ported from anywhere — write fresh, grounded in verified source facts)

- `docs/getting-started.md` (+ es) — orients a reader across the WHOLE ecosystem: what vali-valid
  is, how the core relates to the 4 frontend + 6 backend adapters, a decision table ("I'm using
  React → start here", "I'm building an Express API → start here"), links into
  `/docs/core/guides/quickstart` and each adapter's own quickstart.
- Homepage copy (Section 4) — grounded in the core/adapter READMEs already written this session,
  not invented from scratch.

## 6. Cross-Linking Back From the 5 Source Repos

Once this site builds and its URL scheme is final, update the "Documentation" section of each of
the 5 source repos' `README.md`/`README.es.md` (written earlier this session) to point at the live
Docusaurus URLs instead of (or alongside) the local `./docs/guides/en/` relative paths — e.g.
`vali-valid`'s README "Documentation" section gains
`https://vali-valid-docs.netlify.app/docs/core/guides/quickstart` links; `vali-valid-react`'s gains
`.../docs/adapters/react/...` links. This is a SEPARATE follow-up task per repo, done AFTER this
site is built and its path scheme is confirmed stable — tracked here so it isn't forgotten, but not
part of this plan's task list (five more repos' worth of commits belongs in its own small round,
not bolted onto a Docusaurus scaffold plan).

## Testing / Acceptance

- `npm run build` succeeds with zero broken-link warnings (Docusaurus's own `onBrokenLinks: 'throw'`
  config, set deliberately strict) for both locales.
- `npm run serve` (or `start`) spot-checked in a real browser: homepage renders in both light/dark
  and en/es, at least one full guide + one full API page renders correctly per package (core +
  4 adapters), sidebar navigation matches Section 2's URL scheme exactly.
- No content claims a feature/method that doesn't exist in the current source (spot-checked by
  the final reviewer against the original 5 repos' `docs/` material it was ported from).
