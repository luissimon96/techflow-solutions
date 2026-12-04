import { z } from 'zod';

import {
  contactFormSchema,
  quoteRequestSchema,
  rateLimiter,
  sanitizeHtml,
  validateAndSanitize,
} from '../validation';

function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

describe('validation helpers', () => {
  it('normalizes valid contact form data', () => {
    const result = contactFormSchema.parse({
      name: '  Luis Simon  ',
      email: 'LUIS@EXAMPLE.COM',
      company: '  TechFlow Solutions  ',
      phone: '+55 54 99999-9999',
      subject: '  Novo projeto web  ',
      message: '  Preciso de uma proposta para um sistema web completo.  ',
      consent: true,
    });

    expect(result).toEqual({
      name: 'Luis Simon',
      email: 'luis@example.com',
      company: 'TechFlow Solutions',
      phone: '+55 54 99999-9999',
      subject: 'Novo projeto web',
      message: 'Preciso de uma proposta para um sistema web completo.',
      consent: true,
    });
  });

  it('rejects quote requests without consent', () => {
    const result = quoteRequestSchema.safeParse({
      clientName: 'Luis Simon',
      clientEmail: 'luis@example.com',
      clientPhone: '+55 54 99999-9999',
      clientCompany: 'TechFlow',
      clientPosition: 'Founder',
      projectName: 'Portal Comercial',
      projectDescription: 'Precisamos modernizar a presenca digital e integrar novos fluxos.',
      projectType: 'web-app',
      projectCategory: 'institucional',
      technologies: ['React', 'TypeScript'],
      timeline: '30 dias',
      budget: 'Projeto de médio porte',
      features: ['Dashboard'],
      integrations: ['WhatsApp'],
      platforms: ['web'],
      hasExistingSystem: false,
      consent: false,
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(normalizeText(result.error.issues[0]?.message ?? '')).toBe('Voce deve aceitar os termos para continuar');
    }
  });

  it('sanitizes nested strings recursively after validation', () => {
    const schema = z.object({
      title: z.string(),
      nested: z.object({
        message: z.string(),
      }),
      items: z.array(z.string()),
    });

    const result = validateAndSanitize(schema, {
      title: '  <script>alert(1)</script>Projeto novo  ',
      nested: {
        message: '<iframe src="https://bad.site"></iframe>Detalhes javascript:importantes',
      },
      items: ['ok', '<object>bad</object>seguro'],
    });

    expect(result).toEqual({
      title: 'Projeto novo',
      nested: {
        message: 'Detalhes importantes',
      },
      items: ['ok', 'seguro'],
    });
  });

  it('removes dangerous html fragments from raw strings', () => {
    expect(sanitizeHtml('<script>alert(1)</script>conteudo onclick="x()"')).toBe('conteudo "x()"');
  });

  it('blocks requests after the configured attempt threshold and resets correctly', () => {
    const key = `contact-${Date.now()}`;

    rateLimiter.reset(key);

    expect(rateLimiter.isAllowed(key, 2, 60_000)).toBe(true);
    expect(rateLimiter.isAllowed(key, 2, 60_000)).toBe(true);
    expect(rateLimiter.isAllowed(key, 2, 60_000)).toBe(false);

    rateLimiter.reset(key);

    expect(rateLimiter.isAllowed(key, 2, 60_000)).toBe(true);
  });
});