---
title: "Quickstart"
sidebar_position: 1
description: "Install vali-valid-react, define a schema, and wire useValiValid's form/errors/handleChange/handleSubmit into a login form."
---

# Quickstart

## 1. Install

```bash
npm install vali-valid-react vali-valid
```

`vali-valid` is a peer dependency — install it alongside `vali-valid-react`. Minimum version: `4.4.0`.

## 2. Define a schema

`useValiValid` takes a `vali-valid` v4 object schema, built with `vv.object({...})`:

```ts
import { vv } from 'vali-valid';

const loginSchema = vv.object({
  email: vv.string().required().email(),
  password: vv.string().required().minLength(8),
});
```

## 3. Call the hook

```tsx
import { useValiValid } from 'vali-valid-react';

const { form, errors, handleChange, handleBlur, handleSubmit } = useValiValid({
  schema: loginSchema,
  initial: { email: '', password: '' },
  validateOnBlur: true,
});
```

- `initial` sets the starting values of `form`. It is stored and compared as-is — no automatic coercion. If you need the form to coerce a string input to a number or `Date`, do it in the schema with `.transform()`/`coerce.*`, not here.
- `validateOnBlur: true` means a field is validated when the user leaves it, not on every keystroke. Leave it `false` (the default) for live-as-you-type validation, or use `validateOnSubmit: true` to stay silent until the first submit attempt.

## 4. Wire up the form

```tsx
export default function LoginForm() {
  const { form, errors, handleChange, handleBlur, handleSubmit } = useValiValid({
    schema: loginSchema,
    initial: { email: '', password: '' },
    validateOnBlur: true,
  });

  const onSubmit = handleSubmit((values) => {
    console.log('Submit:', values);
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => handleChange('email', e.target.value)}
        onBlur={() => handleBlur('email')}
      />
      {errors.email?.map((msg) => <p key={msg}>{msg}</p>)}

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => handleChange('password', e.target.value)}
        onBlur={() => handleBlur('password')}
      />
      {errors.password?.map((msg) => <p key={msg}>{msg}</p>)}

      <button type="submit">Login</button>
    </form>
  );
}
```

A few things to note:

- `handleChange(field, value)` is type-checked against the schema's inferred output — `handleChange('email', 123)` is a compile error if `email` is a string field.
- `errors[field]` is `undefined` (never validated yet), `null` (valid), or `string[]` (one or more messages) — never a bare string.
- `handleSubmit(onSubmit)` returns a function you call from your form's `onSubmit`. It runs full validation first and only calls your `onSubmit` callback if the result is valid.

## 5. Where to go next

- [Core concepts](/docs/core/guides/core-concepts) — the schema model `useValiValid` wraps: chaining, mutation, `parse` vs. `safeParse`.
- [Async validation](/docs/adapters/react/guides/async-validation) — debounce and staleness safety for server-side checks.
- [RuleSets for wizards](/docs/adapters/react/guides/rulesets-wizards) — scoping validation to a multi-step form.
- [Warnings](/docs/adapters/react/guides/warnings) — non-blocking messages alongside `errors`.
- [Array fields](/docs/adapters/react/guides/array-fields) — validating one array item before it's committed.
- [API reference](/docs/adapters/react/api/use-vali-valid) — every option and every returned field/method.
