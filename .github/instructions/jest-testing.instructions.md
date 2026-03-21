---
description: Guidelines for writing Jest and React Testing Library tests in TechFlow Solutions
applyTo: 'src/**/*.{ts,tsx}, src/**/__tests__/**/*.{ts,tsx}'
---

# Jest Testing Guidelines

## Frameworks

- Use Jest as the test runner for this repository.
- Use React Testing Library for component tests.
- Use `userEvent` for user interactions.

## Placement and Naming

- Place tests under nearby `__tests__` folders.
- Use `*.test.ts` for library tests and `*.test.tsx` for component tests.

## Assertions

- Prefer accessible queries such as role, label, and text.
- Assert observable behavior, not internal implementation details.
- For WhatsApp URLs, decode the `text` query and assert on stable message fragments.

## Mocking

- Mock external modules and browser APIs at the boundary.
- Reset mocks between tests.
- Restore global spies in `afterAll` or `afterEach` when needed.

## Project-Specific Targets

- Cover client-side validation in `src/lib/validation.ts`.
- Cover WhatsApp integration behavior in `src/lib/whatsapp.ts`.
- Keep tests deterministic and avoid asserting locale timestamps exactly.

## Verification

- Run `npm run test -- --runInBand` after adding or changing tests.