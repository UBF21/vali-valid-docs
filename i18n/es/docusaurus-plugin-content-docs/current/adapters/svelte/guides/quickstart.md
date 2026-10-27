---
title: "Inicio rápido"
sidebar_position: 1
description: "Instalá vali-valid-svelte y elegí entre createValiValid (stores, Svelte 3/4) o useValiValid (runas de Svelte 5) para tu primer formulario de login."
---

# Inicio rápido

## Instalación

```bash
npm install vali-valid-svelte vali-valid
```

`vali-valid` es una peer dependency (≥ 4.7.2). El adaptador necesita `svelte` ≥ 4.0.0;
`useValiValid` además requiere Svelte 5 con un bundler compatible con runas (SvelteKit o Vite +
`@sveltejs/vite-plugin-svelte`).

## Elegí tu punto de entrada

- Escribís `.svelte`/`.svelte.ts` con runas (`$state`, `$derived`) → `useValiValid` desde
  `'vali-valid-svelte/svelte5'`.
- Svelte 3/4, o Svelte 5 sin runas → `createValiValid` desde `'vali-valid-svelte'`.

Ver [Stores vs. runas](/docs/adapters/svelte/guides/stores-vs-runes) para la comparación completa.

## Definí un esquema

Ambos puntos de entrada consumen el mismo esquema de `vali-valid`:

```ts
import { vv } from 'vali-valid';

const loginSchema = vv.object({
  email: vv.string().required().email(),
  password: vv.string().required().minLength(8),
});
```

## Primer formulario — `createValiValid`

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

`form`, `errors`, `isValid`, etc. son **stores** de Svelte — se leen con el prefijo `$` en el
template, o con `get(form)` en código de script.

## Primer formulario — `useValiValid`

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

`useValiValid()` devuelve un solo objeto con propiedades `get` reactivas. Leé directamente de ahí
(`vvForm.form`, `vvForm.errors`) — **nunca lo desestructures**, o el template deja de actualizarse
en silencio (ver [Stores vs. runas](/docs/adapters/svelte/guides/stores-vs-runes)).

## Siguiente

- [Core concepts](/docs/core/guides/core-concepts) — el modelo de schema que envuelven ambos entry points: chaining, mutación, `parse` vs. `safeParse`.
- [Stores vs. runas](/docs/adapters/svelte/guides/stores-vs-runes) — la diferencia de reactividad en profundidad
- [Validación async](/docs/adapters/svelte/guides/async-validation) — checks del lado del servidor con debounce
- [RuleSets para wizards multi-paso](/docs/adapters/svelte/guides/rulesets-wizards) — formularios multi-paso
- API completa: [create-vali-valid](/docs/adapters/svelte/api/create-vali-valid) ·
  [use-vali-valid-svelte](/docs/adapters/svelte/api/use-vali-valid-svelte)
