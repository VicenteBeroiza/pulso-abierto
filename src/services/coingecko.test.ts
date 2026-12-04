import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCryptoPrices } from './coingecko';

describe('fetchCryptoPrices', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('transforma una respuesta exitosa de CoinGecko a CryptoItem[]', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 92000 },
        ethereum: { usd: 3100 },
        solana: { usd: 185.5 },
      }),
    });

    vi.stubGlobal('fetch', mockFetch);

    const result = await fetchCryptoPrices();

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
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
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        priceUsd: 185.5,
        summary: 'Red de alto rendimiento enfocada en baja latencia y comisiones reducidas.',
      },
    ]);
  });

  it('lanza un error cuando response.ok es false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      })
    );

    await expect(fetchCryptoPrices()).rejects.toThrow(
      'Error al consultar CoinGecko (HTTP 503).'
    );
  });
});