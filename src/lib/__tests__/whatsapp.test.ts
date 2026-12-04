import {
  configureWhatsApp,
  getWhatsAppUrl,
  sendWhatsAppContact,
  sendWhatsAppMessage,
  sendWhatsAppQuote,
  sendWhatsAppText,
} from '../whatsapp';

function decodeMessageFromUrl(url: string): string {
  const parsed = new URL(url);
  return decodeURIComponent(parsed.searchParams.get('text') ?? '');
}

function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

describe('whatsapp helpers', () => {
  const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);

  beforeEach(() => {
    configureWhatsApp({
      phoneNumber: '5511999999999',
      baseUrl: 'https://wa.me',
    });
    openSpy.mockClear();
  });

  afterAll(() => {
    configureWhatsApp({
      phoneNumber: '5554997109051',
      baseUrl: 'https://wa.me',
    });
    openSpy.mockRestore();
  });

  it('builds the legacy WhatsApp url with encoded text', () => {
    expect(getWhatsAppUrl('Ola TechFlow')).toBe('https://wa.me/5554997109051?text=Ola%20TechFlow');
  });

  it('opens WhatsApp for a contact message with the configured phone number', () => {
    sendWhatsAppContact({
      name: 'Luis Simon',
      email: 'luis@example.com',
      phone: '+55 54 99999-9999',
      company: 'TechFlow Solutions',
      subject: 'Novo projeto',
      message: 'Gostaria de conversar sobre um novo sistema.',
    });

    expect(openSpy).toHaveBeenCalledTimes(1);

    const [url, target] = openSpy.mock.calls[0] as [string, string];
    const decoded = decodeMessageFromUrl(url);

    expect(target).toBe('_blank');
    expect(url).toContain('https://wa.me/5511999999999?text=');
    expect(decoded).toContain('Soluções Digitais - Novo Contato');
    expect(decoded).toContain('Luis Simon');
    expect(decoded).toContain('luis@example.com');
    expect(decoded).toContain('Novo projeto');
    expect(decoded).toContain('Gostaria de conversar sobre um novo sistema.');
  });

  it('opens WhatsApp for a quote request preserving major project sections', () => {
    sendWhatsAppQuote({
      clientName: 'Luis Simon',
      clientEmail: 'luis@example.com',
      clientPhone: '+55 54 99999-9999',
      clientCompany: 'TechFlow Solutions',
      clientPosition: 'Founder',
      projectName: 'Portal Comercial',
      projectDescription: 'Precisamos de uma plataforma comercial com painel administrativo.',
      projectType: 'web-app',
      projectCategory: 'b2b',
      technologies: ['React', 'TypeScript'],
      timeline: '60 dias',
      budget: 'Projeto de médio porte',
      features: ['Dashboard'],
      integrations: ['WhatsApp'],
      platforms: ['web'],
      mainGoals: 'Aumentar conversao comercial.',
      targetAudience: 'Times de vendas.',
      hasExistingSystem: true,
      existingSystemDetails: 'Existe um CRM legado.',
    });

    const [url] = openSpy.mock.calls[0] as [string, string];
    const decoded = normalizeText(decodeMessageFromUrl(url));

    expect(decoded).toContain('Solicitacao de Orcamento');
    expect(decoded).toContain('Luis Simon');
    expect(decoded).toContain('Portal Comercial');
    expect(decoded).toContain('React, TypeScript');
    expect(decoded).toContain('Aumentar conversao comercial.');
    expect(decoded).toContain('Existe um CRM legado.');
  });

  it('formats generic payloads and plain text messages', () => {
    sendWhatsAppMessage('Checklist', {
      services: ['Sites', 'Apps'],
      urgent: true,
      notes: 'Prioridade alta',
    });
    sendWhatsAppText('Mensagem simples');

    const [genericUrl] = openSpy.mock.calls[0] as [string, string];
    const [textUrl] = openSpy.mock.calls[1] as [string, string];

    expect(decodeMessageFromUrl(genericUrl)).toContain('Services:* Sites, Apps');
    expect(decodeMessageFromUrl(genericUrl)).toContain('Urgent:* Sim');
    expect(decodeMessageFromUrl(genericUrl)).toContain('Prioridade alta');
    expect(decodeMessageFromUrl(textUrl)).toBe('Mensagem simples');
  });
});