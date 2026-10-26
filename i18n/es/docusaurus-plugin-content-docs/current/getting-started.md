---
title: "Primeros pasos"
sidebar_position: 1
description: "Elegí el paquete de vali-valid correcto para tu stack — solo el core, o combinado con el adaptador de React, Vue, Svelte o Angular."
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
