---
title: "Quickstart"
sidebar_position: 1
description: "Instalá vali-valid-angular y armá un FormGroup tipado de Reactive Forms con toFormGroup(), y leé un resultado validado con getTypedValue()."
---

# Quickstart

## Instalación

```bash
npm install vali-valid vali-valid-angular
```

Dependencias de peer: `vali-valid >=4.7.2`, `@angular/forms`/`@angular/common`/`@angular/core`
`>=15.0.0`.

## Definir un schema

Un schema de `vali-valid` es la única fuente de verdad tanto para la validación como para la
forma del output tipado del formulario.

```ts
import { vv } from 'vali-valid';

const loginSchema = vv.object({
  email: vv.string().email(),
  password: vv.string().min(8),
});
```

## Construir el formulario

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

      <button type="submit" [disabled]="form.invalid">Iniciar sesión</button>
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

`toFormGroup(fb, schema, options?)` construye un `FormControl` por campo (o un `FormGroup`/
`FormArray` anidado para schemas anidados), con el `ValidatorFn`/`AsyncValidatorFn` correcto ya
conectado. Cada fallo a nivel de campo aparece en `control.errors['valiValid']` como un
`string[]`.

`getTypedValue(form, schema, options?)` vuelve a ejecutar `schema.safeParse()` contra
`form.getRawValue()` al momento del submit y devuelve un `result.data` tipado y garantizado
válido — nunca el `form.value` sin tipar de Angular.

## Siguientes pasos

- [Core concepts](/docs/core/guides/core-concepts) — el modelo de schema que envuelven `toFormGroup()`/`getTypedValue()`: chaining, mutación, `parse` vs. `safeParse`.
- [Arquitectura](/docs/adapters/angular/guides/architecture) — por qué este paquete son funciones puente, no una librería
  de estado de formulario, y la separación de validadores que hace internamente.
- [Formularios y arrays anidados](/docs/adapters/angular/guides/nested-forms-and-arrays)
- [RuleSets y wizards](/docs/adapters/angular/guides/rulesets-wizards)
- [Warnings no bloqueantes](/docs/adapters/angular/guides/warnings)
