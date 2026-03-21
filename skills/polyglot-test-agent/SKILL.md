---
name: polyglot-test-agent
description: 'Local project skill for planning and implementing automated tests in phases for TechFlow Solutions.'
---

# Polyglot Test Agent

Use this skill when asked to add or expand automated tests.

## Recommended Flow

1. Research the existing test setup and nearby test patterns.
2. Select the highest-value untested modules first.
3. Add tests in small batches.
4. Run Jest after each batch and fix failures before expanding scope.

## Priority Targets In This Repository

- `src/lib/validation.ts`
- `src/lib/whatsapp.ts`
- Form-heavy pages in `src/pages/`

## Quality Bar

- Tests must compile and pass under Jest.
- Mock browser-only behavior explicitly.
- Prefer stable behavior assertions over snapshots unless the snapshot is small and intentional.