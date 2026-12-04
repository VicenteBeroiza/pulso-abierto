import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from './HomePage';
import * as coingeckoService from '../services/coingecko';
import { useFavoritesStore } from '../store/favoritesStore';
import type { CryptoItem } from '../types/crypto';

const MOCK_CRYPTOS: CryptoItem[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    priceUsd: 92000,
    summary: 'Red descentralizada pionera y principal referencia del mercado cripto.',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    priceUsd: 3100,
    summary: 'Plataforma de contratos inteligentes y aplicaciones descentralizadas.',
  },
];

function renderHomePage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );
}

describe('HomePage - Flujo de consulta, estados y favoritos', () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('muestra estado de carga, despliega resultados y permite marcar favoritos con persistencia', async () => {
    const user = userEvent.setup();

    let resolveFetch!: (value: CryptoItem[]) => void;
    const fetchSpy = vi
      .spyOn(coingeckoService, 'fetchCryptoPrices')
      .mockImplementation(
        () =>
          new Promise<CryptoItem[]>((resolve) => {
            resolveFetch = resolve;
          })
      );

    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Consultar precios' }));

    expect(
      screen.getByText('Cargando cotizaciones desde CoinGecko...')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Consultando...' })
    ).toBeDisabled();

    resolveFetch(MOCK_CRYPTOS);

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('Ethereum')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const favButtons = screen.getAllByRole('button', {
      name: 'Marcar como favorito',
    });
    await user.click(favButtons[0]);

    expect(screen.getByText('Favoritos guardados: 1')).toBeInTheDocument();
    expect(useFavoritesStore.getState().favoriteIds).toEqual(['bitcoin']);

    const stored = JSON.parse(
      localStorage.getItem('pulso-abierto-favorites') as string
    ) as { state: { favoriteIds: string[] } };
    expect(stored.state.favoriteIds).toEqual(['bitcoin']);
  });

  it('muestra estado vacío cuando no hay resultados o el filtro no coincide', async () => {
    const user = userEvent.setup();

    vi.spyOn(coingeckoService, 'fetchCryptoPrices').mockResolvedValue(MOCK_CRYPTOS);

    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();

    const searchInput = screen.getByLabelText('Buscar criptomoneda');
    await user.type(searchInput, 'inexistente');

    expect(
      screen.getByText(
        'No se encontraron criptomonedas que coincidan con la consulta o filtro actual.'
      )
    ).toBeInTheDocument();
  });

  it('maneja error de consulta y permite recuperar los datos con Reintentar consulta', async () => {
    const user = userEvent.setup();

    const fetchSpy = vi
      .spyOn(coingeckoService, 'fetchCryptoPrices')
      .mockRejectedValueOnce(new Error('Fallo temporal de red'))
      .mockResolvedValueOnce(MOCK_CRYPTOS);

    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Consultar precios' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      '[Error] Fallo temporal de red'
    );

    await user.click(screen.getByRole('button', { name: 'Reintentar consulta' }));

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});