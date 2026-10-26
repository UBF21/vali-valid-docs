---
title: "Getting Started"
sidebar_position: 1
description: "Pick the right vali-valid package for your stack — core only, or paired with the React, Vue, Svelte, or Angular adapter."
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
