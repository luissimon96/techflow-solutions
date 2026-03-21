import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChakraProvider } from '@chakra-ui/react';
import { HelmetProvider } from 'react-helmet-async';
import QuoteRequest from '../QuoteRequest';
import theme from '../../theme';

import { getWhatsAppUrl, sendWhatsAppQuote } from '@/lib/whatsapp';

const navigateMock = jest.fn();
const toastMock = jest.fn();

const locationState: Record<string, unknown> = {};

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => navigateMock,
    useLocation: () => ({ state: locationState }),
  };
});

jest.mock('@chakra-ui/react', () => {
  const actual = jest.requireActual('@chakra-ui/react');
  return {
    ...actual,
    useToast: () => toastMock,
  };
});

jest.mock('@/lib/whatsapp', () => ({
  getWhatsAppUrl: jest.fn(() => 'https://wa.me/5554997109051?text=msg'),
  sendWhatsAppQuote: jest.fn(),
}));

const getWhatsAppUrlMock = getWhatsAppUrl as jest.Mock;
const sendWhatsAppQuoteMock = sendWhatsAppQuote as jest.Mock;

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <HelmetProvider>
    <ChakraProvider theme={theme}>{children}</ChakraProvider>
  </HelmetProvider>
);

describe('QuoteRequest Page', () => {
  const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);

  beforeEach(() => {
    Object.keys(locationState).forEach(key => {
      delete locationState[key];
    });
    jest.clearAllMocks();
  });

  afterAll(() => {
    openSpy.mockRestore();
  });

  it('preenche campos com state vindo de outra rota', async () => {
    Object.assign(locationState, {
      projectName: 'Portal B2B',
      projectType: 'Desenvolvimento Web',
      timeline: '1-2 meses',
      budget: 'R$ 30.000 - R$ 50.000',
      projectDescription: 'Projeto predefinido para acelerar atendimento.',
      mainGoals: 'Aumentar conversion rate.',
    });

    render(
      <TestWrapper>
        <QuoteRequest />
      </TestWrapper>
    );

    expect(await screen.findByDisplayValue('Portal B2B')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Desenvolvimento Web')).toBeInTheDocument();
    expect(screen.getByDisplayValue('1-2 meses')).toBeInTheDocument();
    expect(screen.getByDisplayValue('R$ 30.000 - R$ 50.000')).toBeInTheDocument();
  });

  it('mostra erro e nao envia quando dados obrigatorios estao invalidos', async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <QuoteRequest />
      </TestWrapper>
    );

    await user.type(screen.getByRole('textbox', { name: /nome completo/i }), 'A');
    await user.type(screen.getByRole('textbox', { name: /e-mail/i }), 'ok@example.com');
    await user.type(screen.getByRole('textbox', { name: /nome do projeto/i }), 'AB');
    await user.selectOptions(screen.getByRole('combobox', { name: /tipo de projeto/i }), 'Desenvolvimento Web');
    await user.selectOptions(screen.getByRole('combobox', { name: /prazo desejado/i }), '1-2 meses');
    await user.selectOptions(screen.getByRole('combobox', { name: /faixa de orçamento/i }), 'R$ 30.000 - R$ 50.000');
    await user.type(screen.getByRole('textbox', { name: /descrição do projeto/i }), 'curta');
    await user.click(screen.getByRole('checkbox', { name: /concordo com o tratamento/i }));

    await user.click(screen.getByRole('button', { name: /solicitar orçamento/i }));

    expect(sendWhatsAppQuoteMock).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(toastMock).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Dados inválidos',
          status: 'error',
        })
      );
    });
  });

  it('envia para whatsapp com dados validos e permite abertura manual', async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <QuoteRequest />
      </TestWrapper>
    );

    await user.type(screen.getByRole('textbox', { name: /nome completo/i }), 'Luis Simon');
    await user.type(screen.getByRole('textbox', { name: /e-mail/i }), 'luis@example.com');
    await user.type(screen.getByRole('textbox', { name: /nome do projeto/i }), 'Plataforma Comercial');
    await user.selectOptions(screen.getByRole('combobox', { name: /tipo de projeto/i }), 'Desenvolvimento Web');
    await user.selectOptions(screen.getByRole('combobox', { name: /prazo desejado/i }), '1-2 meses');
    await user.selectOptions(screen.getByRole('combobox', { name: /faixa de orçamento/i }), 'R$ 30.000 - R$ 50.000');
    await user.type(
      screen.getByRole('textbox', { name: /descrição do projeto/i }),
      'Precisamos de um produto com area administrativa e acompanhamento de leads.'
    );
    await user.click(screen.getByRole('checkbox', { name: /concordo com o tratamento/i }));

    await user.click(screen.getByRole('button', { name: /solicitar orçamento/i }));

    await waitFor(() => {
      expect(sendWhatsAppQuoteMock).toHaveBeenCalledWith(
        expect.objectContaining({
          clientName: 'Luis Simon',
          clientEmail: 'luis@example.com',
          projectName: 'Plataforma Comercial',
          projectType: 'Desenvolvimento Web',
          projectCategory: 'Desenvolvimento Web',
          consent: true,
        })
      );
    });

    expect(toastMock).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Redirecionando para WhatsApp... 📱',
        status: 'success',
      })
    );

    await user.click(screen.getByRole('button', { name: /abrir whatsapp manualmente/i }));
    expect(getWhatsAppUrlMock).toHaveBeenCalled();
    expect(openSpy).toHaveBeenCalledWith('https://wa.me/5554997109051?text=msg', '_blank');
  });

  it('executa navegacao de volta ao clicar em Voltar', async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <QuoteRequest />
      </TestWrapper>
    );

    await user.click(screen.getByRole('button', { name: /^voltar$/i }));
    expect(navigateMock).toHaveBeenCalledWith(-1);
  });
});