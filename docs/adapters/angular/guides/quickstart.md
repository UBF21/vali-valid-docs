---
title: "Quickstart"
sidebar_position: 1
description: "Install vali-valid-angular and build a typed Reactive Forms FormGroup with toFormGroup(), then read a validated result with getTypedValue()."
---

# Quickstart

## Install

```bash
npm install vali-valid vali-valid-angular
```

Peer dependencies: `vali-valid >=4.7.2`, `@angular/forms`/`@angular/common`/`@angular/core`
`>=15.0.0`.

## Define a schema

A `vali-valid` schema is the single source of truth for both validation and the shape of your
form's typed output.

```ts
import { vv } from 'vali-valid';

const loginSchema = vv.object({
  email: vv.string().email(),
  password: vv.string().min(8),
});
```

## Build the form

```ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { toFormGroup, getTypedValue } from 'vali-valid-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="email" type="email" />
      <div *ngIf="form.get('email')?.errors?.['valiValid'] as errs">
        <p *ngFor="let msg of errs">{{ msg }}</p>
      </div>

      <input formControlName="password" type="password" />
      <div *ngIf="form.get('password')?.errors?.['valiValid'] as errs">
        <p *ngFor="let msg of errs">{{ msg }}</p>
      </div>

      <button type="submit" [disabled]="form.invalid">Log in</button>
    </form>
  `,
})
export class LoginComponent implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = toFormGroup(this.fb, loginSchema);
  }

  onSubmit(): void {
    const result = getTypedValue(this.form, loginSchema);
    if (result.success) {
      console.log(result.data); // { email: string; password: string }
    }
  }
}
```

`toFormGroup(fb, schema, options?)` builds one `FormControl` per field (or a nested
`FormGroup`/`FormArray` for nested schemas), with the right `ValidatorFn`/`AsyncValidatorFn`
already attached. Every field-level failure shows up under `control.errors['valiValid']` as a
`string[]`.

`getTypedValue(form, schema, options?)` re-runs `schema.safeParse()` against
`form.getRawValue()` at submit time and hands back a typed, guaranteed-valid `result.data` —
never Angular's loosely-typed `form.value`.

## Next steps

- [Core concepts](/docs/core/guides/core-concepts) — the schema model `toFormGroup()`/`getTypedValue()` wrap: chaining, mutation, `parse` vs. `safeParse`.
- [Architecture](/docs/adapters/angular/guides/architecture) — why this package is bridge functions, not a form-state
  library, and the validator-splitting it does internally.
- [Nested forms and arrays](/docs/adapters/angular/guides/nested-forms-and-arrays)
- [RuleSets & wizards](/docs/adapters/angular/guides/rulesets-wizards)
- [Non-blocking warnings](/docs/adapters/angular/guides/warnings)
