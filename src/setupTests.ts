import { TextDecoder, TextEncoder } from 'node:util';
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';

if (typeof globalThis.TextEncoder === 'undefined') {
  Object.assign(globalThis, { TextDecoder, TextEncoder });
}

// Adiciona matchers do jest-axe
expect.extend(toHaveNoViolations);

// Limpa o DOM após cada teste
afterEach(() => {
  cleanup();
});