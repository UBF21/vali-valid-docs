---
title: "Quickstart"
sidebar_position: 1
description: "Install vali-valid-svelte and pick createValiValid (stores, Svelte 3/4) vs. useValiValid (Svelte 5 runes) for your first login form."
---

# Quickstart

## Install

```bash
npm install vali-valid-svelte vali-valid
```

`vali-valid` is a peer dependency (≥ 4.7.2). The adapter needs `svelte` ≥ 4.0.0; `useValiValid`
additionally requires Svelte 5 with a runes-aware bundler (SvelteKit or Vite +
`@sveltejs/vite-plugin-svelte`).

## Pick your entry point

- Writing `.svelte`/`.svelte.ts` with runes (`$state`, `$derived`) → `useValiValid` from
  `'vali-valid-svelte/svelte5'`.
- Svelte 3/4, or Svelte 5 without runes → `createValiValid` from `'vali-valid-svelte'`.

See [Stores vs. runes](/docs/adapters/svelte/guides/stores-vs-runes) for the full comparison.

## Define a schema

Both entry points consume the same `vali-valid` schema:

```ts
import { vv } from 'vali-valid';

const loginSchema = vv.object({
  email: vv.string().required().email(),
  password: vv.string().required().minLength(8),
});
```

## First form — `createValiValid`

```svelte
<script>
  import { createValiValid } from 'vali-valid-svelte';

  const { form, errors, isValid, handleChange, handleSubmit } = createValiValid({
    schema: loginSchema,
    initial: { email: '', password: '' },
  });

  const onSubmit = handleSubmit((values) => console.log('Submit:', values));
</script>

<form on:submit|preventDefault={onSubmit}>
  <input value={$form.email} on:input={(e) => handleChange('email', e.target.value)} />
  {#each ($errors.email || []) as msg}<p>{msg}</p>{/each}

  <input type="password" value={$form.password}
    on:input={(e) => handleChange('password', e.target.value)} />
  {#each ($errors.password || []) as msg}<p>{msg}</p>{/each}

  <button type="submit" disabled={!$isValid}>Login</button>
</form>
```

`form`, `errors`, `isValid`, etc. are Svelte **stores** — read them with the `$` prefix in the
template, or `get(form)` in script code.

## First form — `useValiValid`

```svelte
<script>
  import { useValiValid } from 'vali-valid-svelte/svelte5';

  const vvForm = useValiValid({
    schema: loginSchema,
    initial: { email: '', password: '' },
  });

  const onSubmit = vvForm.handleSubmit((values) => console.log('Submit:', values));
</script>

<form onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
  <input value={vvForm.form.email} oninput={(e) => vvForm.handleChange('email', e.target.value)} />
  {#each (vvForm.errors.email || []) as msg}<p>{msg}</p>{/each}

  <input type="password" value={vvForm.form.password}
    oninput={(e) => vvForm.handleChange('password', e.target.value)} />
  {#each (vvForm.errors.password || []) as msg}<p>{msg}</p>{/each}

  <button type="submit" disabled={!vvForm.isValid}>Login</button>
</form>
```

`useValiValid()` returns one object with reactive `get` properties. Read directly off it
(`vvForm.form`, `vvForm.errors`) — **never destructure it**, or the template stops updating
silently (see [Stores vs. runes](/docs/adapters/svelte/guides/stores-vs-runes)).

## Next

- [Core concepts](/docs/core/guides/core-concepts) — the schema model both entry points wrap: chaining, mutation, `parse` vs. `safeParse`.
- [Stores vs. runes](/docs/adapters/svelte/guides/stores-vs-runes) — the reactivity difference in depth
- [Async validation](/docs/adapters/svelte/guides/async-validation) — server-side checks with debounce
- [RuleSets for multi-step wizards](/docs/adapters/svelte/guides/rulesets-wizards) — multi-step forms
- Full API: [create-vali-valid](/docs/adapters/svelte/api/create-vali-valid) ·
  [use-vali-valid-svelte](/docs/adapters/svelte/api/use-vali-valid-svelte)
