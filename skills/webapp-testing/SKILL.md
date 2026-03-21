---
name: webapp-testing
description: Toolkit guidance for testing TechFlow Solutions web flows with browser automation or focused UI validation.
---

# Web Application Testing

Use this skill when validating frontend flows such as contact forms, quote requests, responsive behavior, and WhatsApp CTA interactions.

## Core Guidance

- Prefer unit and component tests first for deterministic coverage.
- Use browser automation only when a real navigation or rendering flow must be exercised.
- Validate form behavior through realistic interactions.
- Prefer role-based selectors and visible text over styling selectors.

## TechFlow Focus Areas

- Contact and quote forms
- WhatsApp CTA links and message generation
- Responsive layout smoke checks
- Accessibility of headings, buttons, and form controls

## Verification Patterns

- Capture stable assertions around URLs, labels, and visible states.
- Avoid brittle assertions around animation or exact timestamps.