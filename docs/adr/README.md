# Architecture Decision Records

This directory contains the Architecture Decision Records (ADR) for Project Kairos, using the [MADR](https://adr.github.io/madr/) format.

## Index

| ADR | Title | Status | Phase |
|-----|-------|--------|-------|
| [0001](0001-use-astro-with-zero-runtime-philosophy.md) | Use Astro 5 with Zero-Runtime Overhead Philosophy | Accepted | Init |
| [0002](0002-inline-i18n-with-prefix-routing.md) | Inline I18n with Prefix Routing | Accepted | Phase 1 |
| [0003](0003-nanostores-for-state-management.md) | Nano Stores for State Management | Accepted | Phase 1 |
| [0004](0004-atomic-design-component-architecture.md) | Atomic Design Component Architecture | Accepted | Phase 2 |
| [0005](0005-content-collections-for-dynamic-theme-routing.md) | Content Collections for Dynamic Theme Routing | Accepted | Phase 3 |
| [0006](0006-shared-atomic-components-refactor.md) | Shared Atomic Components Refactor | Accepted | Phase 4 |
| [0007](0007-hybrid-ssr-ssg-rendering-strategy.md) | Hybrid SSR + Selective SSG Rendering Strategy | Superseded by [0009](0009-full-static-output.md) | Phase 4 |
| [0008](0008-projects-content-collection.md) | Shared Projects Content Collection with Optional Facets | Accepted | Phase 5 |
| [0009](0009-full-static-output.md) | Fully Static Output | Accepted | Launch |

## Creating a New ADR

1. Copy [template.md](template.md)
2. Name it `XXXX-short-title.md` (next sequential number)
3. Fill in all sections
4. Add an entry to the index table above
