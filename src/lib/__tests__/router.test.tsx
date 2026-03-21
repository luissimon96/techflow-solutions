import { router } from '../router';

describe('app router', () => {
  it('mantem o contrato principal de rotas publicas', () => {
    const rootRoute = router.routes.find(route => route.path === '/');

    expect(rootRoute).toBeDefined();
    expect(rootRoute && 'children' in rootRoute).toBe(true);

    const children = rootRoute?.children ?? [];
    const childPaths = children.map(child => child.path).filter(Boolean);

    expect(children.some(child => child.index === true)).toBe(true);
    expect(childPaths).toEqual(
      expect.arrayContaining(['servicos', 'servicos-ti', 'sobre', 'contato', 'orcamento'])
    );
  });

  it('expoe rota de orcamento explicitamente', () => {
    const rootRoute = router.routes.find(route => route.path === '/');
    const children = rootRoute?.children ?? [];

    expect(children.some(child => child.path === 'orcamento')).toBe(true);
  });
});