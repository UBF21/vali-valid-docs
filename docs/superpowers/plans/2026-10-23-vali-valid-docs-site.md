# vali-valid-docs Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and locally verify a bilingual (en/es) Docusaurus v3 site for the vali-valid
ecosystem, with every guide/API page migrated from the 5 sibling repos at the fixed URLs the spec
defines, plus a custom homepage.

**Architecture:** Docusaurus v3 classic preset (TypeScript config), Docusaurus's built-in i18n
plugin for en/es, content ported file-by-file from each sibling repo's already-written
`docs/guides/{en,es}/*.md` + `docs/api/{en,es}/*.md`, custom React homepage replacing the default
landing page.

**Tech Stack:** Docusaurus 3.x, React 18, TypeScript, MDX, Node >= 20 (Docusaurus 3's own stated
minimum — confirmed via docusaurus.io/docs/installation; none of the 5 sibling repos' own
`engines.node` floors apply here since this is a separate toolchain).

**Spec:** `docs/superpowers/specs/2026-10-23-vali-valid-docs-site-design.md`

## Global Constraints

- Default locale `en`, secondary `es` — Docusaurus's built-in i18n plugin only.
- `url: 'https://vali-valid-docs.netlify.app'`, `baseUrl: '/'`.
- `onBrokenLinks: 'throw'` in `docusaurus.config.ts` — the build must fail on any broken link.
- Content is relocated + relinked, never rewritten in substance. If a migration task finds a real
  factual error while relocating a file, fix it in place and note it in the task's completion
  report — do not otherwise edit prose.
- No sandboxes/StackBlitz/live-code in this plan — `docs/examples.md` is a single placeholder page.
- Nothing is pushed to `origin` or deployed as part of this plan — local `npm run build` +
  `npm run serve` is the acceptance bar for every task.
- Node floor for `netlify.toml`'s `NODE_VERSION`: `20` (Docusaurus 3's documented minimum).
- Validator count for the homepage stat bar: reuse the already-verified figure from
  `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid\README.md` line 3-4 ("~60 built-in
  validators") — do not recount from source in this plan; that figure was already verified by the
  docs-writing round earlier this session.

---

## Full URL → Source-File Mapping (reference for every migration task)

Every migrated file gets this exact front matter shape (derive `title` from the source file's own
first `#` heading; `sidebar_position` is the file's 1-based position in the lists below):

```md
---
title: "<first H1 text, without the leading '#'>"
sidebar_position: <N>
---
```

### Core (`vali-valid`, repo root `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid`)

Guides (`docs/guides/{en,es}/*.md` → `docs/core/guides/*.md` / `i18n/es/docusaurus-plugin-content-docs/current/core/guides/*.md`), `sidebar_position` 1-10 in this order:
1. `quickstart.md`
2. `core-concepts.md`
3. `migration-from-zod.md`
4. `rulesets.md`
5. `severity.md`
6. `dates-and-timezones.md`
7. `problem-details.md`
8. `i18n.md`
9. `server-adapters.md`
10. `forms-and-frontend-adapters.md`

API (`docs/api/{en,es}/*.md` → `docs/core/api/*.md`), `sidebar_position` 1-8:
1. `primitives.md`
2. `collections.md`
3. `composition.md`
4. `modifiers.md`
5. `file-and-image.md`
6. `form-controller.md`
7. `server-adapters.md`
8. `i18n-and-config.md`

### React (`vali-valid-react`, `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-React`)

Guides → `docs/adapters/react/guides/*.md`, position 1-5: `quickstart.md`, `async-validation.md`,
`rulesets-wizards.md`, `warnings.md`, `array-fields.md`.
API → `docs/adapters/react/api/*.md`, position 1: `use-vali-valid.md`.

### Vue (`vali-valid-vue`, `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Vue`)

Guides → `docs/adapters/vue/guides/*.md`, position 1-5: same 5 filenames as React.
API → `docs/adapters/vue/api/*.md`, position 1: `use-vali-valid.md`.

### Svelte (`vali-valid-svelte`, `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Svelte`)

Guides → `docs/adapters/svelte/guides/*.md`, position 1-6: `quickstart.md`,
`stores-vs-runes.md`, `async-validation.md`, `rulesets-wizards.md`, `warnings.md`,
`array-fields.md`.
API → `docs/adapters/svelte/api/*.md`, position 1-2: `create-vali-valid.md`,
`use-vali-valid-svelte.md`.

### Angular (`vali-valid-angular`, `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Angular`)

Guides → `docs/adapters/angular/guides/*.md`, position 1-6: `quickstart.md`, `architecture.md`,
`rulesets-wizards.md`, `warnings.md`, `nested-forms-and-arrays.md`, `array-fields.md`.
API → `docs/adapters/angular/api/*.md`, position 1-3: `to-validator-functions.md`,
`to-form-group.md`, `helpers.md`.

### Internal link rewriting (applies to every migrated file)

Every source guide/API file links to its siblings with a RELATIVE path (e.g. a React guide linking
`../../api/en/use-vali-valid.md`, or the README's old `./docs/guides/en/async-validation.md`
style). Rewrite every such link to the new fixed Docusaurus path from the mapping above, written
as an absolute site path WITHOUT the `/docs` prefix repeated twice and WITHOUT a `.md` extension
(Docusaurus convention) — e.g. a React guide's link to the `use-vali-valid` API page becomes
`/docs/adapters/react/api/use-vali-valid`. A link to a sibling repo's content (e.g. React's guide
linking to something in core) becomes `/docs/core/guides/<slug>` etc., using the same mapping
table for whichever repo is the link's real target.

---

## Task 1: Scaffold the Docusaurus site, i18n, and Netlify config

**Files:**
- Create: entire Docusaurus scaffold via `npx create-docusaurus@latest . classic --typescript`
  run inside `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Docs` (repo root already has
  `.git` + `docs/superpowers/` — the scaffolder must run in-place, not into a subdirectory; if it
  refuses because the directory isn't empty, use `npx create-docusaurus@latest vali-valid-docs-tmp
  classic --typescript` into a sibling temp folder and move its generated files up into this repo
  root, then delete the temp folder).
- Modify: `docusaurus.config.ts`
- Modify: `sidebars.ts`
- Create: `netlify.toml`
- Create: `docs/examples.md` (+ `i18n/es/docusaurus-plugin-content-docs/current/examples.md`)
- Create: `docs/getting-started.md` (+ its `es` counterpart under
  `i18n/es/docusaurus-plugin-content-docs/current/getting-started.md`)
- Delete: the scaffold's default `docs/intro.md`, `docs/tutorial-basics/`,
  `docs/tutorial-extras/`, `blog/` directory (not used by this site), and
  `src/pages/markdown-page.md` (default example page).

**Interfaces:**
- Produces: a working `npm run build`/`npm run start`/`npm run serve` toolchain that every later
  task's content lands into. The sidebar category IDs `core`, `adapters/react`, `adapters/vue`,
  `adapters/svelte`, `adapters/angular` (established in `sidebars.ts` here) are what every later
  migration task's files must resolve under.

- [ ] **Step 1: Scaffold via a temp sibling directory**

```bash
cd "C:\Users\fmontenegro\Documents\proyectos"
npx create-docusaurus@latest vali-valid-docs-tmp classic --typescript
```

Then move everything it generated (except its own `.git`, which must NOT overwrite the real repo's
git history) into `Vali-Valid-Docs`:

```bash
cd "C:\Users\fmontenegro\Documents\proyectos"
rm -rf vali-valid-docs-tmp/.git
cp -r vali-valid-docs-tmp/. Vali-Valid-Docs/
rm -rf vali-valid-docs-tmp
```

- [ ] **Step 2: Remove the scaffold's example content**

```bash
cd "C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Docs"
rm -rf docs/intro.md docs/tutorial-basics docs/tutorial-extras blog src/pages/markdown-page.md
```

- [ ] **Step 3: Configure `docusaurus.config.ts`**

Edit these top-level fields (keep the scaffold's existing TypeScript structure/imports, this is a
field-by-field edit, not a full rewrite):

```ts
const config: Config = {
  title: 'Vali-Valid',
  tagline: 'Schema validation for TypeScript — React, Vue, Svelte, Angular & 6 server frameworks',
  favicon: 'img/favicon.ico', // keep the scaffold's default favicon for now

  url: 'https://vali-valid-docs.netlify.app',
  baseUrl: '/',

  organizationName: 'UBF21',
  projectName: 'vali-valid-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: undefined, // no "edit this page" — not a community-edited wiki
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Vali-Valid',
      logo: { alt: 'Vali-Valid logo', src: 'img/logo.svg' },
      items: [
        { to: '/docs/getting-started', label: 'Docs', position: 'left' },
        { to: '/docs/examples', label: 'Examples', position: 'left' },
        {
          href: 'https://www.npmjs.com/package/vali-valid',
          label: 'npm',
          position: 'right',
        },
        { type: 'localeDropdown', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [{ label: 'Getting Started', to: '/docs/getting-started' }],
        },
        {
          title: 'Packages',
          items: [
            { label: 'vali-valid', href: 'https://www.npmjs.com/package/vali-valid' },
            { label: 'vali-valid-react', href: 'https://www.npmjs.com/package/vali-valid-react' },
            { label: 'vali-valid-vue', href: 'https://www.npmjs.com/package/vali-valid-vue' },
            { label: 'vali-valid-svelte', href: 'https://www.npmjs.com/package/vali-valid-svelte' },
            { label: 'vali-valid-angular', href: 'https://www.npmjs.com/package/vali-valid-angular' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Vali-Valid.`,
    },
  } satisfies Preset.ThemeConfig,
};
```

`img/logo.svg` can stay as the scaffold's placeholder SVG for this task — the homepage task (Task
2) is where the real brand mark is built.

- [ ] **Step 4: Configure `sidebars.ts`**

Replace the scaffold's auto-generated sidebar with an explicit structure (explicit, not
`{ type: 'autogenerated', dirName: '.' }`, so category order/labels are controlled, not
alphabetical):

```ts
import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'getting-started',
    {
      type: 'category',
      label: 'Core',
      items: [
        { type: 'category', label: 'Guides', items: [{ type: 'autogenerated', dirName: 'core/guides' }] },
        { type: 'category', label: 'API Reference', items: [{ type: 'autogenerated', dirName: 'core/api' }] },
      ],
    },
    {
      type: 'category',
      label: 'React',
      items: [
        { type: 'category', label: 'Guides', items: [{ type: 'autogenerated', dirName: 'adapters/react/guides' }] },
        { type: 'category', label: 'API Reference', items: [{ type: 'autogenerated', dirName: 'adapters/react/api' }] },
      ],
    },
    {
      type: 'category',
      label: 'Vue',
      items: [
        { type: 'category', label: 'Guides', items: [{ type: 'autogenerated', dirName: 'adapters/vue/guides' }] },
        { type: 'category', label: 'API Reference', items: [{ type: 'autogenerated', dirName: 'adapters/vue/api' }] },
      ],
    },
    {
      type: 'category',
      label: 'Svelte',
      items: [
        { type: 'category', label: 'Guides', items: [{ type: 'autogenerated', dirName: 'adapters/svelte/guides' }] },
        { type: 'category', label: 'API Reference', items: [{ type: 'autogenerated', dirName: 'adapters/svelte/api' }] },
      ],
    },
    {
      type: 'category',
      label: 'Angular',
      items: [
        { type: 'category', label: 'Guides', items: [{ type: 'autogenerated', dirName: 'adapters/angular/guides' }] },
        { type: 'category', label: 'API Reference', items: [{ type: 'autogenerated', dirName: 'adapters/angular/api' }] },
      ],
    },
    'examples',
  ],
};

export default sidebars;
```

`type: 'autogenerated'` per leaf category is safe here (not the root-level choice this plan is
avoiding) — within a single category, ordering falls back to each file's own `sidebar_position`
front matter, which every migration task sets explicitly (see the mapping table above), so there
is no alphabetical-order risk at the leaf level.

- [ ] **Step 5: Write `netlify.toml`**

```toml
[build]
  command = "npm run build"
  publish = "build"

[build.environment]
  NODE_VERSION = "20"
```

- [ ] **Step 6: Write `docs/getting-started.md` (English)**

```md
---
title: "Getting Started"
sidebar_position: 1
---

# Getting Started

Vali-Valid is a framework-agnostic TypeScript schema validation engine — a Zod-style
`parse`/`safeParse` API, ~60 built-in validators, 5 locales (en/es/pt/fr/de), and zero runtime
dependencies. The core package (`vali-valid`) has no framework dependency at all; 4 first-party
adapters wire it into React, Vue, Svelte, and Angular, and 6 first-party server adapters wire it
into Express, Fastify, Koa, Hapi, plain Node `http`, and NestJS.

## Which package do I need?

| Your project | Install | Start here |
|---|---|---|
| Framework-agnostic validation only (no form UI) | `vali-valid` | [Core quickstart](/docs/core/guides/quickstart) |
| React form | `vali-valid` + `vali-valid-react` | [React quickstart](/docs/adapters/react/guides/quickstart) |
| Vue 3 form | `vali-valid` + `vali-valid-vue` | [Vue quickstart](/docs/adapters/vue/guides/quickstart) |
| Svelte form | `vali-valid` + `vali-valid-svelte` | [Svelte quickstart](/docs/adapters/svelte/guides/quickstart) |
| Angular Reactive Forms | `vali-valid` + `vali-valid-angular` | [Angular quickstart](/docs/adapters/angular/guides/quickstart) |
| Express / Fastify / Koa / Hapi / Node `http` / NestJS API | `vali-valid` only (`vali-valid/server/<name>`) | [Server adapters](/docs/core/guides/server-adapters) |

Every frontend/backend adapter shares the exact same schema and error shape — the same
`vv.object({...})` you write once works for client-side form validation AND server-side request
validation, with the same i18n and the same error messages on both sides.

## What makes vali-valid different

- **Severity** — a check can be non-blocking (`{ severity: 'warning' }`), so a form can nudge the
  user without stopping submission. See [Severity](/docs/core/guides/severity).
- **RuleSets** — tag checks with `{ ruleSet: 'step1' }` and validate only a subset per call, built
  for multi-step wizards and partial-update endpoints. See [RuleSets](/docs/core/guides/rulesets).
- **Timezone-aware date validators** — `minAge()`, `isWeekday()`, and friends accept a real IANA
  `options.timezone`. See [Dates & Timezones](/docs/core/guides/dates-and-timezones).
- **RFC 7807 error responses** — every server adapter can return a `ProblemDetails` body. See
  [Problem Details](/docs/core/guides/problem-details).

## Next step

New to vali-valid entirely? Start with the [Core quickstart](/docs/core/guides/quickstart) — every
framework adapter builds on the same schema API it teaches.
```

- [ ] **Step 7: Write `docs/getting-started.md`'s Spanish counterpart**

Create `i18n/es/docusaurus-plugin-content-docs/current/getting-started.md` — same structure,
natural Spanish prose (not a mechanical translation), same links (Docusaurus resolves `/docs/...`
links correctly inside the `es` locale automatically, no `/es/` prefix needed in the link text
itself):

```md
---
title: "Primeros pasos"
sidebar_position: 1
---

# Primeros pasos

Vali-Valid es un motor de validación de schemas en TypeScript agnóstico de framework — una API
`parse`/`safeParse` al estilo Zod, ~60 validadores incorporados, 5 locales (en/es/pt/fr/de) y cero
dependencias en tiempo de ejecución. El paquete core (`vali-valid`) no depende de ningún framework;
4 adaptadores de primera parte lo conectan a React, Vue, Svelte y Angular, y 6 adaptadores de
servidor de primera parte lo conectan a Express, Fastify, Koa, Hapi, el `http` plano de Node y
NestJS.

## ¿Qué paquete necesito?

| Tu proyecto | Instalá | Arrancá acá |
|---|---|---|
| Solo validación agnóstica (sin UI de formulario) | `vali-valid` | [Quickstart del core](/docs/core/guides/quickstart) |
| Formulario en React | `vali-valid` + `vali-valid-react` | [Quickstart de React](/docs/adapters/react/guides/quickstart) |
| Formulario en Vue 3 | `vali-valid` + `vali-valid-vue` | [Quickstart de Vue](/docs/adapters/vue/guides/quickstart) |
| Formulario en Svelte | `vali-valid` + `vali-valid-svelte` | [Quickstart de Svelte](/docs/adapters/svelte/guides/quickstart) |
| Reactive Forms de Angular | `vali-valid` + `vali-valid-angular` | [Quickstart de Angular](/docs/adapters/angular/guides/quickstart) |
| API en Express / Fastify / Koa / Hapi / Node `http` / NestJS | solo `vali-valid` (`vali-valid/server/<name>`) | [Adaptadores de servidor](/docs/core/guides/server-adapters) |

Todos los adaptadores de frontend/backend comparten exactamente el mismo schema y la misma forma
de error — el mismo `vv.object({...})` que escribís una vez sirve tanto para validar un formulario
en el cliente como para validar un request en el servidor, con el mismo i18n y los mismos mensajes
de error en ambos lados.

## Qué hace diferente a vali-valid

- **Severity** — un check puede ser no bloqueante (`{ severity: 'warning' }`), para que un
  formulario pueda avisar sin bloquear el envío. Ver [Severity](/docs/core/guides/severity).
- **RuleSets** — etiquetá checks con `{ ruleSet: 'step1' }` y validá solo un subconjunto por
  llamada, pensado para wizards de varios pasos y endpoints de actualización parcial. Ver
  [RuleSets](/docs/core/guides/rulesets).
- **Validadores de fecha con zona horaria real** — `minAge()`, `isWeekday()` y similares aceptan
  un `options.timezone` IANA real. Ver [Fechas y zonas horarias](/docs/core/guides/dates-and-timezones).
- **Respuestas de error RFC 7807** — cualquier adaptador de servidor puede devolver un cuerpo
  `ProblemDetails`. Ver [Problem Details](/docs/core/guides/problem-details).

## Siguiente paso

¿Nunca usaste vali-valid? Arrancá con el [quickstart del core](/docs/core/guides/quickstart) —
todos los adaptadores de framework parten de la misma API de schemas que enseña ahí.
```

- [ ] **Step 8: Write `docs/examples.md` placeholder (+ es)**

```md
---
title: "Examples"
sidebar_position: 1
---

# Examples

Interactive, runnable sandboxes are coming soon — once the vali-valid packages are published to
npm, this page will embed live, editable examples for every framework and every feature (async
validation, RuleSets wizards, Severity warnings, timezone-aware dates, server-side validation).

In the meantime, every guide in these docs includes complete, working code samples you can copy
directly into your own project — start with [Getting Started](/docs/getting-started).
```

Spanish counterpart at `i18n/es/docusaurus-plugin-content-docs/current/examples.md`:

```md
---
title: "Ejemplos"
sidebar_position: 1
---

# Ejemplos

Los sandboxes interactivos y ejecutables llegan pronto — una vez que los paquetes de vali-valid
estén publicados en npm, esta página va a embeber ejemplos en vivo y editables para cada framework
y cada feature (validación asíncrona, wizards con RuleSets, warnings de Severity, fechas con zona
horaria, validación del lado del servidor).

Mientras tanto, cada guía de esta documentación incluye muestras de código completas y
funcionales que podés copiar directo a tu proyecto — arrancá con
[Primeros pasos](/docs/getting-started).
```

- [ ] **Step 9: Install dependencies and verify the scaffold builds**

```bash
cd "C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Docs"
npm install
npm run build
```

Expected: build succeeds (it will currently only contain `getting-started` and `examples` —
every category referenced in `sidebars.ts` whose directory doesn't exist yet will make the build
fail with a missing-directory error from the autogenerated-sidebar plugin). To get a GREEN build
at the end of this task specifically (before any content-migration task has run), create one
placeholder file per not-yet-populated category directory, each with minimal real front matter and
a one-line body, e.g.:

```bash
mkdir -p docs/core/guides docs/core/api docs/adapters/react/guides docs/adapters/react/api docs/adapters/vue/guides docs/adapters/vue/api docs/adapters/svelte/guides docs/adapters/svelte/api docs/adapters/angular/guides docs/adapters/angular/api
```

For each of those 10 directories, write a temporary `_placeholder.md`:

```md
---
title: "Coming soon"
sidebar_position: 999
---

Content for this section is being migrated — see the implementation plan.
```

(Each content-migration task, Tasks 3-7, deletes its own two `_placeholder.md` files — guides and
api — as its first step, once real content exists to replace them.)

Re-run `npm run build` — expected: succeeds, zero broken-link warnings.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold Docusaurus site, i18n, sidebars, netlify config, getting-started"
```

---

## Task 2: Homepage

**Files:**
- Create: `src/pages/index.tsx`
- Create: `src/components/HomepageSections/Hero.tsx`
- Create: `src/components/HomepageSections/StatBar.tsx`
- Create: `src/components/HomepageSections/QuickstartSteps.tsx`
- Create: `src/components/HomepageSections/FeatureGrid.tsx`
- Create: `src/components/HomepageSections/ExploreCards.tsx`
- Create: `src/components/HomepageSections/FinalCta.tsx`
- Create: `src/css/custom.css` (extend the scaffold's generated file — don't overwrite its CSS
  variables wholesale, append the homepage-specific rules below)

**Interfaces:**
- Consumes: nothing from other tasks (reads static copy only — this task does not depend on
  content migration being done first; Tasks 1 and 2 can run in either order, but Task 1 must exist
  first since it's the scaffold).
- Produces: the site's `/` route. No other task depends on this one.

- [ ] **Step 1: Write `src/components/HomepageSections/Hero.tsx`**

```tsx
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

const QUICKSTART_CODE = `import { vv } from 'vali-valid';

const LoginSchema = vv.object({
  email: vv.string().email(),
  password: vv.string().minLength(8),
});

const result = LoginSchema.safeParse({ email: 'bad', password: '123' });
if (!result.success) {
  console.log(result.error.flatten());
  // { email: ['Does not have email format.'], password: [...] }
}`;

export default function Hero(): JSX.Element {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.versionPill}>v4.7.4 · 60+ validators · 0 deps</span>
          <h1 className={styles.heroTitle}>
            Vali<span className={styles.heroTitleAccent}>-Valid</span>
          </h1>
          <p className={styles.heroTagline}>
            Schema validation for TypeScript — a Zod-style API, 4 first-party frontend adapters,
            6 first-party server adapters, zero runtime dependencies.
          </p>
          <div className={styles.frameworkBadges}>
            <Link to="/docs/adapters/react/guides/quickstart" className={styles.badge}>React</Link>
            <Link to="/docs/adapters/vue/guides/quickstart" className={styles.badge}>Vue</Link>
            <Link to="/docs/adapters/svelte/guides/quickstart" className={styles.badge}>Svelte</Link>
            <Link to="/docs/adapters/angular/guides/quickstart" className={styles.badge}>Angular</Link>
            <Link to="/docs/core/guides/server-adapters" className={styles.badge}>Node</Link>
          </div>
          <div className={styles.heroCtas}>
            <Link className={styles.ctaPrimary} to="/docs/getting-started">
              Get Started →
            </Link>
            <Link className={styles.ctaSecondary} href="https://www.npmjs.com/package/vali-valid">
              npm package
            </Link>
          </div>
          <div className={styles.installBox}>
            <code>npm install vali-valid</code>
          </div>
        </div>
        <div className={styles.heroCode}>
          <CodeBlock language="ts" title="login.ts">
            {QUICKSTART_CODE}
          </CodeBlock>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Write `src/components/HomepageSections/StatBar.tsx`**

```tsx
import styles from './styles.module.css';

const STATS = [
  { value: '60+', label: 'Validators' },
  { value: '5', label: 'Locales' },
  { value: '4 + 6', label: 'Frontend + Server adapters' },
  { value: '0', label: 'Dependencies' },
];

export default function StatBar(): JSX.Element {
  return (
    <div className={styles.statBar}>
      {STATS.map((s) => (
        <div key={s.label} className={styles.statItem}>
          <div className={styles.statValue}>{s.value}</div>
          <div className={styles.statLabel}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Write `src/components/HomepageSections/QuickstartSteps.tsx`**

```tsx
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

const STEPS = [
  {
    n: '01',
    title: 'Install',
    body: 'One command, no peer deps for the core package.',
    code: `npm install vali-valid`,
  },
  {
    n: '02',
    title: 'Define a schema',
    body: 'Type-safe, chainable, the same schema works client- and server-side.',
    code: `const schema = vv.object({\n  email: vv.string().email(),\n});`,
  },
  {
    n: '03',
    title: 'Validate',
    body: '`safeParse()` never throws — always a typed result.',
    code: `const result = schema.safeParse(data);\nif (!result.success) { /* ... */ }`,
  },
];

export default function QuickstartSteps(): JSX.Element {
  return (
    <section className={styles.quickstartSection}>
      <h2 className={styles.sectionTitle}>Up and running in 3 steps</h2>
      <div className={styles.quickstartGrid}>
        {STEPS.map((s) => (
          <div key={s.n} className={styles.quickstartCard}>
            <div className={styles.stepBadge}>{s.n}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <CodeBlock language="ts">{s.code}</CodeBlock>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Write `src/components/HomepageSections/FeatureGrid.tsx`**

```tsx
import styles from './styles.module.css';

const FEATURES = [
  { n: 1, title: 'Severity', body: 'Non-blocking warnings live alongside blocking errors, from the same parse call.' },
  { n: 2, title: 'RuleSets', body: 'Tag checks and validate only a subset per call — built for multi-step wizards.' },
  { n: 3, title: 'Timezone-aware dates', body: 'minAge()/isWeekday()/dateBetween() accept a real IANA timezone.' },
  { n: 4, title: 'RFC 7807 errors', body: 'Every server adapter can return a standard ProblemDetails body.' },
  { n: 5, title: 'i18n — 5 locales', body: 'en/es/pt/fr/de, plus a DisplayNameResolver for field names in messages.' },
  { n: 6, title: 'Zero dependencies', body: 'The core package ships with no runtime dependencies at all.' },
  { n: 7, title: 'Safe async validation', body: 'Framework adapters guard against a slow async check overwriting a newer result.' },
  { n: 8, title: 'Framework-agnostic core', body: 'One engine, 4 first-party frontend adapters built on the same FormController.' },
  { n: 9, title: 'Nested composition', body: 'vv.object()/vv.array() compose into deeply nested, fully typed schemas.' },
  { n: 10, title: '6 server adapters', body: 'Express, Fastify, Koa, Hapi, Node http, and NestJS, all first-party.' },
];

export default function FeatureGrid(): JSX.Element {
  return (
    <section className={styles.featureSection}>
      <div className={styles.featureGrid}>
        {FEATURES.map((f) => (
          <div key={f.n} className={styles.featureCard}>
            <span className={styles.featureNumber}>{String(f.n).padStart(2, '0')}</span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Write `src/components/HomepageSections/ExploreCards.tsx`**

```tsx
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const CARDS = [
  { title: 'Getting Started', body: 'Orient yourself across the ecosystem', to: '/docs/getting-started' },
  { title: 'Core', body: 'Schemas, RuleSets, Severity, dates', to: '/docs/core/guides/quickstart' },
  { title: 'React', body: 'useValiValid hook', to: '/docs/adapters/react/guides/quickstart' },
  { title: 'Vue', body: 'useValiValid composable', to: '/docs/adapters/vue/guides/quickstart' },
  { title: 'Svelte', body: 'Stores + runes', to: '/docs/adapters/svelte/guides/quickstart' },
  { title: 'Angular', body: 'Reactive Forms bridge', to: '/docs/adapters/angular/guides/quickstart' },
];

export default function ExploreCards(): JSX.Element {
  return (
    <section className={styles.exploreSection}>
      <h2 className={styles.sectionTitle}>Explore the docs</h2>
      <div className={styles.exploreGrid}>
        {CARDS.map((c) => (
          <Link key={c.title} to={c.to} className={styles.exploreCard}>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Write `src/components/HomepageSections/FinalCta.tsx`**

```tsx
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function FinalCta(): JSX.Element {
  return (
    <section className={styles.finalCta}>
      <h2>Ready to validate?</h2>
      <p>One install. Zero dependencies. Full validation power.</p>
      <Link className={styles.ctaPrimary} to="/docs/getting-started">
        Get Started →
      </Link>
    </section>
  );
}
```

- [ ] **Step 7: Write `src/pages/index.tsx`**

```tsx
import Layout from '@theme/Layout';
import Hero from '@site/src/components/HomepageSections/Hero';
import StatBar from '@site/src/components/HomepageSections/StatBar';
import QuickstartSteps from '@site/src/components/HomepageSections/QuickstartSteps';
import FeatureGrid from '@site/src/components/HomepageSections/FeatureGrid';
import ExploreCards from '@site/src/components/HomepageSections/ExploreCards';
import FinalCta from '@site/src/components/HomepageSections/FinalCta';

export default function Home(): JSX.Element {
  return (
    <Layout
      title="Vali-Valid"
      description="Schema validation for TypeScript — React, Vue, Svelte, Angular & 6 server frameworks"
    >
      <Hero />
      <main>
        <StatBar />
        <QuickstartSteps />
        <FeatureGrid />
        <ExploreCards />
        <FinalCta />
      </main>
    </Layout>
  );
}
```

- [ ] **Step 8: Write `src/components/HomepageSections/styles.module.css`**

```css
.hero {
  padding: 4rem 2rem;
  background: radial-gradient(circle at top left, #1a1530, #0b0b14 60%);
  color: #f1f1f8;
}
.heroInner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  align-items: center;
}
.versionPill {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border: 1px solid #38bdf8;
  border-radius: 999px;
  color: #38bdf8;
  font-size: 0.8rem;
  font-family: var(--ifm-font-family-monospace);
}
.heroTitle { font-size: 3.5rem; margin: 1rem 0; }
.heroTitleAccent {
  background: linear-gradient(90deg, #22d3ee, #818cf8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.heroTagline { font-size: 1.1rem; color: #b7b7c9; max-width: 42ch; }
.frameworkBadges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin: 1.5rem 0; }
.badge {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: #1e1b33;
  color: #d8d8e8 !important;
  font-size: 0.85rem;
  text-decoration: none;
}
.heroCtas { display: flex; gap: 1rem; margin-bottom: 1rem; }
.ctaPrimary {
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  background: linear-gradient(90deg, #22d3ee, #818cf8);
  color: #0b0b14 !important;
  font-weight: 600;
  text-decoration: none;
}
.ctaSecondary {
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid #3a3a52;
  color: #f1f1f8 !important;
  text-decoration: none;
}
.installBox {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #14121f;
  border-radius: 0.4rem;
  font-family: var(--ifm-font-family-monospace);
}
.statBar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  max-width: 900px;
  margin: 3rem auto;
  padding: 0 2rem;
  text-align: center;
}
.statValue { font-size: 2.5rem; font-weight: 700; color: #22d3ee; }
.statLabel { color: var(--ifm-color-emphasis-700); }
.sectionTitle { text-align: center; font-size: 2rem; margin-bottom: 2rem; }
.quickstartSection, .exploreSection { max-width: 1100px; margin: 4rem auto; padding: 0 2rem; }
.quickstartGrid, .exploreGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}
.quickstartCard, .exploreCard, .featureCard {
  padding: 1.5rem;
  border: 1px solid var(--ifm-color-emphasis-300);
  border-radius: 0.75rem;
  text-decoration: none;
  color: inherit;
}
.stepBadge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: linear-gradient(90deg, #22d3ee, #818cf8);
  color: #0b0b14;
  font-weight: 700;
  margin-bottom: 0.75rem;
}
.featureSection { max-width: 1200px; margin: 4rem auto; padding: 0 2rem; }
.featureGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}
.featureNumber { color: var(--ifm-color-emphasis-500); font-family: var(--ifm-font-family-monospace); }
.finalCta {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--ifm-color-emphasis-100);
  border-radius: 1rem;
  max-width: 900px;
  margin: 4rem auto;
}
@media (max-width: 900px) {
  .heroInner { grid-template-columns: 1fr; }
  .statBar { grid-template-columns: repeat(2, 1fr); }
}
```

- [ ] **Step 9: Verify in a real browser**

```bash
npm run start
```

Open `http://localhost:3000/` — confirm: hero renders with the gradient title and code panel, stat
bar shows 4 numbers, 3-step quickstart renders, 10-card feature grid renders, 6 explore cards
link correctly (clicking one may 404 until its content-migration task lands — that's expected at
this point in the plan), final CTA renders, dark mode is the default. Toggle to light mode and
confirm readability (no invisible-white-on-white text). Switch the locale dropdown to `es` and
confirm the navbar/footer translate (the homepage's hardcoded English copy staying in English on
the `/es/` route is ACCEPTABLE for this task — translating the homepage itself is not in scope;
only `/docs/*` pages are bilingual per the spec).

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: add custom homepage (hero, stats, quickstart, features, explore cards, CTA)"
```

---

## Task 3: Migrate core (`vali-valid`) docs

**Files:**
- Create: `docs/core/guides/*.md` (10 files) + `i18n/es/docusaurus-plugin-content-docs/current/core/guides/*.md` (10 files)
- Create: `docs/core/api/*.md` (8 files) + `i18n/es/docusaurus-plugin-content-docs/current/core/api/*.md` (8 files)
- Delete: `docs/core/guides/{quickstart,server-adapters,severity,rulesets,dates-and-timezones,problem-details}.md`,
  `docs/core/api/placeholder.md` (Task 1 actually shipped slug-matching stub files here, NOT a
  single `_placeholder.md` — underscore-prefixed files are invisible to Docusaurus's docs plugin,
  and `getting-started.md`'s own mandated links needed real slugs to resolve under
  `onBrokenLinks: 'throw'`; see Task 1's report for the full reasoning)

**Interfaces:**
- Consumes: Task 1's sidebar category structure (`core/guides`, `core/api` directories must
  already exist per `sidebars.ts`).
- Produces: every `/docs/core/guides/<slug>` and `/docs/core/api/<slug>` page other tasks' internal
  links may reference.

- [ ] **Step 1: Delete this category's placeholders**

```bash
rm docs/core/guides/quickstart.md docs/core/guides/server-adapters.md docs/core/guides/severity.md docs/core/guides/rulesets.md docs/core/guides/dates-and-timezones.md docs/core/guides/problem-details.md docs/core/api/placeholder.md
```

(These 6 guide-stub filenames collide 1:1 with 6 of this task's own real output filenames in Step
3 below — deleting them first, then writing the real file at the same path, is equivalent to
overwriting; either order works, but delete-then-write matches the rest of this plan's pattern.)

- [ ] **Step 2: Read every source file**

Read all 10 files in `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid\docs\guides\en\`, all 10
in `...\docs\guides\es\`, all 8 in `...\docs\api\en\`, all 8 in `...\docs\api\es\` (36 files
total) — these already exist, are already verified against the core's real source code (written
earlier this session), and are the exact content to relocate.

- [ ] **Step 3: Write each English guide to `docs/core/guides/<same-filename>.md`**

For each of the 10 files (`quickstart.md`, `core-concepts.md`, `migration-from-zod.md`,
`rulesets.md`, `severity.md`, `dates-and-timezones.md`, `problem-details.md`, `i18n.md`,
`server-adapters.md`, `forms-and-frontend-adapters.md`, in that `sidebar_position` order per the
mapping table above):

1. Copy the source file's full body verbatim.
2. Prepend front matter: `title` = the source file's own first `# Heading` text (without the `#`),
   `sidebar_position` = its 1-based position in the list above.
3. Rewrite every internal markdown link per the "Internal link rewriting" rules above — every
   cross-link in these 10 files points to another core guide/API page (no cross-repo links expected
   here), so the rewrite is `./other-guide.md` → `/docs/core/guides/other-guide` (or
   `/docs/core/api/other-page` for links into the API reference).
4. Write the result to `docs/core/guides/<same-filename>.md`.

- [ ] **Step 4: Write each Spanish guide to `i18n/es/docusaurus-plugin-content-docs/current/core/guides/<same-filename>.md`**

Same procedure as Step 3, reading from `...\docs\guides\es\<filename>.md`, same front matter rule
(the Spanish source file's own first `# Encabezado`), same link rewriting (the link TARGETS stay
the same `/docs/core/guides/...`/`/docs/core/api/...` paths — Docusaurus's i18n routing adds the
`/es/` prefix automatically based on which locale is currently active, so the Spanish file's links
must NOT hardcode `/es/` themselves).

- [ ] **Step 5: Write each English API page to `docs/core/api/<same-filename>.md`**

Same procedure as Step 3, for the 8 files in `...\docs\api\en\` (`primitives.md`,
`collections.md`, `composition.md`, `modifiers.md`, `file-and-image.md`, `form-controller.md`,
`server-adapters.md`, `i18n-and-config.md`, in that order), writing to `docs/core/api/`.

- [ ] **Step 6: Write each Spanish API page to `i18n/es/docusaurus-plugin-content-docs/current/core/api/<same-filename>.md`**

Same procedure as Step 4, for the 8 files in `...\docs\api\es\`.

- [ ] **Step 7: Build and verify**

```bash
npm run build
```

Expected: succeeds, zero broken-link errors. If `onBrokenLinks: 'throw'` fails on a link this task
introduced, fix that specific link (it means a link-rewrite in Step 3/4/5/6 targeted a path that
doesn't exist yet — cross-check against the mapping table) and rebuild.

```bash
npm run serve
```

Open `http://localhost:3000/docs/core/guides/quickstart` and `http://localhost:3000/docs/core/api/primitives`
— confirm both render with correct content and working sidebar navigation showing all 10 guides +
8 API pages under "Core". Switch to `/es/docs/core/guides/quickstart` — confirm the Spanish version
renders.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "docs: migrate core guides and API reference (en/es)"
```

---

## Task 4: Migrate React (`vali-valid-react`) docs

**Files:**
- Create: `docs/adapters/react/guides/*.md` (5 files) + es counterparts (5 files)
- Create: `docs/adapters/react/api/use-vali-valid.md` + es counterpart
- Delete: `docs/adapters/react/guides/quickstart.md`, `docs/adapters/react/api/placeholder.md`
  (Task 1 shipped a slug-matching `quickstart.md` stub here, not `_placeholder.md` — see the note
  on Task 3's delete step above for why)

**Interfaces:**
- Consumes: Task 1's sidebar structure. Independent of Task 3 (no cross-links expected between
  React's docs and core's docs based on how these were written — if Step 2 below finds one anyway,
  rewrite it per the mapping table same as any other link).
- Produces: `/docs/adapters/react/guides/*` and `/docs/adapters/react/api/use-vali-valid`.

- [ ] **Step 1: Delete this category's placeholders**

```bash
rm docs/adapters/react/guides/quickstart.md docs/adapters/react/api/placeholder.md
```

- [ ] **Step 2: Read every source file**

Read all 5 files in `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-React\docs\guides\en\`,
5 in `...\guides\es\`, 1 in `...\docs\api\en\use-vali-valid.md`, 1 in `...\docs\api\es\use-vali-valid.md`
(12 files total).

- [ ] **Step 3: Write each English guide to `docs/adapters/react/guides/<same-filename>.md`**

Same procedure as Task 3 Step 3 — front matter from the file's own H1, `sidebar_position` 1-5 in
order `quickstart.md`, `async-validation.md`, `rulesets-wizards.md`, `warnings.md`,
`array-fields.md`; rewrite internal links to `/docs/adapters/react/guides/...` or
`/docs/adapters/react/api/use-vali-valid`.

- [ ] **Step 4: Write the Spanish guides to `i18n/es/docusaurus-plugin-content-docs/current/adapters/react/guides/<same-filename>.md`**

Same as Task 3 Step 4.

- [ ] **Step 5: Write the English API page to `docs/adapters/react/api/use-vali-valid.md`**

Same procedure, `sidebar_position: 1`.

- [ ] **Step 6: Write the Spanish API page to `i18n/es/docusaurus-plugin-content-docs/current/adapters/react/api/use-vali-valid.md`**

- [ ] **Step 7: Build and verify**

```bash
npm run build && npm run serve
```

Open `http://localhost:3000/docs/adapters/react/guides/quickstart` and
`http://localhost:3000/docs/adapters/react/api/use-vali-valid` — confirm both render, sidebar shows
5 guides + 1 API page under "React", and `/es/docs/adapters/react/guides/quickstart` renders the
Spanish version.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "docs: migrate React adapter guides and API reference (en/es)"
```

---

## Task 5: Migrate Vue (`vali-valid-vue`) docs

**Files:**
- Create: `docs/adapters/vue/guides/*.md` (5 files) + es counterparts
- Create: `docs/adapters/vue/api/use-vali-valid.md` + es counterpart
- Delete: `docs/adapters/vue/guides/quickstart.md`, `docs/adapters/vue/api/placeholder.md`
  (Task 1 shipped a slug-matching `quickstart.md` stub here, not `_placeholder.md` — see the note
  on Task 3's delete step above for why)

**Interfaces:**
- Consumes: Task 1's sidebar structure. Independent of Tasks 3-4.
- Produces: `/docs/adapters/vue/guides/*` and `/docs/adapters/vue/api/use-vali-valid`.

- [ ] **Step 1: Delete this category's placeholders**

```bash
rm docs/adapters/vue/guides/quickstart.md docs/adapters/vue/api/placeholder.md
```

- [ ] **Step 2: Read every source file**

Read all 5 files in `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Vue\docs\guides\en\`,
5 in `...\guides\es\`, 1 in `...\docs\api\en\use-vali-valid.md`, 1 in `...\docs\api\es\use-vali-valid.md`.

- [ ] **Step 3: Write each English guide to `docs/adapters/vue/guides/<same-filename>.md`**

Same ordering/rule as Task 4 Step 3, links rewritten to `/docs/adapters/vue/...`.

- [ ] **Step 4: Write the Spanish guides to `i18n/es/docusaurus-plugin-content-docs/current/adapters/vue/guides/<same-filename>.md`**

- [ ] **Step 5: Write the English API page to `docs/adapters/vue/api/use-vali-valid.md`**

- [ ] **Step 6: Write the Spanish API page to `i18n/es/docusaurus-plugin-content-docs/current/adapters/vue/api/use-vali-valid.md`**

- [ ] **Step 7: Build and verify**

```bash
npm run build && npm run serve
```

Open `http://localhost:3000/docs/adapters/vue/guides/quickstart` and
`http://localhost:3000/docs/adapters/vue/api/use-vali-valid` — confirm rendering, sidebar, and the
`/es/` counterpart, same checks as Task 4 Step 7.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "docs: migrate Vue adapter guides and API reference (en/es)"
```

---

## Task 6: Migrate Svelte (`vali-valid-svelte`) docs

**Files:**
- Create: `docs/adapters/svelte/guides/*.md` (6 files) + es counterparts
- Create: `docs/adapters/svelte/api/create-vali-valid.md`, `use-vali-valid-svelte.md` + es counterparts
- Delete: `docs/adapters/svelte/guides/quickstart.md`, `docs/adapters/svelte/api/placeholder.md`
  (Task 1 shipped a slug-matching `quickstart.md` stub here, not `_placeholder.md` — see the note
  on Task 3's delete step above for why)

**Interfaces:**
- Consumes: Task 1's sidebar structure. Independent of Tasks 3-5.
- Produces: `/docs/adapters/svelte/guides/*` and `/docs/adapters/svelte/api/{create-vali-valid,use-vali-valid-svelte}`.

- [ ] **Step 1: Delete this category's placeholders**

```bash
rm docs/adapters/svelte/guides/quickstart.md docs/adapters/svelte/api/placeholder.md
```

- [ ] **Step 2: Read every source file**

Read all 6 files in `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Svelte\docs\guides\en\`,
6 in `...\guides\es\`, 2 in `...\docs\api\en\`, 2 in `...\docs\api\es\` (16 files total).

- [ ] **Step 3: Write each English guide to `docs/adapters/svelte/guides/<same-filename>.md`**

`sidebar_position` 1-6 in order: `quickstart.md`, `stores-vs-runes.md`, `async-validation.md`,
`rulesets-wizards.md`, `warnings.md`, `array-fields.md`. Links rewritten to
`/docs/adapters/svelte/...`.

- [ ] **Step 4: Write the Spanish guides to `i18n/es/docusaurus-plugin-content-docs/current/adapters/svelte/guides/<same-filename>.md`**

- [ ] **Step 5: Write each English API page to `docs/adapters/svelte/api/<same-filename>.md`**

`sidebar_position` 1-2: `create-vali-valid.md`, `use-vali-valid-svelte.md`.

- [ ] **Step 6: Write each Spanish API page to `i18n/es/docusaurus-plugin-content-docs/current/adapters/svelte/api/<same-filename>.md`**

- [ ] **Step 7: Build and verify**

```bash
npm run build && npm run serve
```

Open `http://localhost:3000/docs/adapters/svelte/guides/stores-vs-runes` (the Svelte-specific
guide — confirm it exists and renders, since this is the one guide unique to this adapter) and
`http://localhost:3000/docs/adapters/svelte/api/create-vali-valid` — confirm rendering, sidebar
shows 6 guides + 2 API pages, and the `/es/` counterpart renders.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "docs: migrate Svelte adapter guides and API reference (en/es)"
```

---

## Task 7: Migrate Angular (`vali-valid-angular`) docs

**Files:**
- Create: `docs/adapters/angular/guides/*.md` (6 files) + es counterparts
- Create: `docs/adapters/angular/api/to-validator-functions.md`, `to-form-group.md`, `helpers.md` + es counterparts
- Delete: `docs/adapters/angular/guides/quickstart.md`, `docs/adapters/angular/api/placeholder.md`
  (Task 1 shipped a slug-matching `quickstart.md` stub here, not `_placeholder.md` — see the note
  on Task 3's delete step above for why)

**Interfaces:**
- Consumes: Task 1's sidebar structure. Independent of Tasks 3-6.
- Produces: `/docs/adapters/angular/guides/*` and `/docs/adapters/angular/api/{to-validator-functions,to-form-group,helpers}`.

- [ ] **Step 1: Delete this category's placeholders**

```bash
rm docs/adapters/angular/guides/quickstart.md docs/adapters/angular/api/placeholder.md
```

- [ ] **Step 2: Read every source file**

Read all 6 files in `C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Angular\docs\guides\en\`,
6 in `...\guides\es\`, 3 in `...\docs\api\en\`, 3 in `...\docs\api\es\` (18 files total).

- [ ] **Step 3: Write each English guide to `docs/adapters/angular/guides/<same-filename>.md`**

`sidebar_position` 1-6 in order: `quickstart.md`, `architecture.md`, `rulesets-wizards.md`,
`warnings.md`, `nested-forms-and-arrays.md`, `array-fields.md`. Links rewritten to
`/docs/adapters/angular/...`.

- [ ] **Step 4: Write the Spanish guides to `i18n/es/docusaurus-plugin-content-docs/current/adapters/angular/guides/<same-filename>.md`**

- [ ] **Step 5: Write each English API page to `docs/adapters/angular/api/<same-filename>.md`**

`sidebar_position` 1-3: `to-validator-functions.md`, `to-form-group.md`, `helpers.md`.

- [ ] **Step 6: Write each Spanish API page to `i18n/es/docusaurus-plugin-content-docs/current/adapters/angular/api/<same-filename>.md`**

- [ ] **Step 7: Build and verify**

```bash
npm run build && npm run serve
```

Open `http://localhost:3000/docs/adapters/angular/guides/architecture` (the Angular-specific
guide explaining the bridge-function design) and `http://localhost:3000/docs/adapters/angular/api/to-form-group`
— confirm rendering, sidebar shows 6 guides + 3 API pages, and the `/es/` counterpart renders.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "docs: migrate Angular adapter guides and API reference (en/es)"
```

---

## Task 8: Final sidebar/navbar polish and full-site verification

**Files:**
- Modify: `docusaurus.config.ts` (if Task 2's browser check surfaced a real navbar/footer issue)
- Modify: `sidebars.ts` (only if a category needs a label tweak discovered during this task's
  full walkthrough)

**Interfaces:**
- Consumes: every prior task's output — this is the integration/acceptance task, not new content.
- Produces: the final, acceptance-tested site.

- [ ] **Step 1: Full production build**

```bash
cd "C:\Users\fmontenegro\Documents\proyectos\Vali-Valid-Docs"
npm run build
```

Expected: succeeds with ZERO broken-link warnings (the `onBrokenLinks: 'throw'`/
`onBrokenMarkdownLinks: 'throw'` config from Task 1 makes this a hard gate, not advisory) for BOTH
locales. If it fails, the error message names the exact file and broken link — fix it against the
mapping table in this plan's header and rebuild.

- [ ] **Step 2: Serve and walk the full site in a real browser**

```bash
npm run serve
```

Checklist (English, `http://localhost:3000/`):
- Homepage renders correctly in both light and dark mode.
- Every one of the 6 "Explore the docs" cards navigates to a real, rendered page (no 404s —
  this re-verifies Task 2's cards now that all 5 migration tasks have landed).
- Sidebar shows, in order: Getting Started, Core (Guides: 10 items / API Reference: 8 items),
  React (5/1), Vue (5/1), Svelte (6/2), Angular (6/3), Examples.
- Click through at least 3 random guide pages per package (15 total) — confirm no raw unrendered
  markdown, no broken internal links, no leftover `../../` relative paths that should have been
  rewritten.

Checklist (Spanish, `http://localhost:3000/es/`):
- Locale dropdown switches correctly from any page (confirm it lands on the Spanish version of
  the SAME page, not the Spanish homepage — Docusaurus does this automatically if the i18n file
  structure is correct; if it doesn't, the Spanish file is missing or misnamed for that route).
- Spot-check the same 15 pages' Spanish counterparts render.

- [ ] **Step 3: Remove dev-only artifacts**

Confirm no leftover placeholder/stub files remain anywhere under `docs/` or `i18n/` (Task 1 shipped
these as `placeholder.md` and slug-matching stubs like `quickstart.md`/`severity.md` with
`sidebar_position: 999`, not literally `_placeholder.md` — see Task 3's delete-step note):

```bash
grep -rl "sidebar_position: 999" docs i18n
```

Expected: no output. If any remain, a content-migration task (3-7) was skipped for that category —
go back and complete it before proceeding.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: final sidebar/navbar verification, remove migration placeholders"
```

This is the last task in the plan. Deploying to Netlify (connecting the live
`vali-valid-docs.netlify.app` site to this repo, or pushing to `origin`) and the Section 6
cross-linking follow-up (updating the 5 sibling repos' READMEs to point at these live URLs) are
explicitly OUT OF SCOPE here — see the spec's "Global Constraints" and Section 6.
