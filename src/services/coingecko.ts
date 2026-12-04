import { z } from 'zod';
import {
  SUPPORTED_CRYPTO_IDS,
  type CryptoId,
  type CryptoItem,
} from '../types/crypto';

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

const coinPriceSchema = z.object({
  usd: z.number().finite().nonnegative().optional(),
});

const coingeckoResponseSchema = z.object({
  bitcoin: coinPriceSchema.optional(),
  ethereum: coinPriceSchema.optional(),
  solana: coinPriceSchema.optional(),
});

const CRYPTO_META: Record<
  CryptoId,
  { name: string; symbol: string; summary: string }
> = {
  bitcoin: {
    name: 'Bitcoin',
    symbol: 'BTC',
    summary: 'Red descentralizada pionera y principal referencia del mercado cripto.',
  },
  ethereum: {
    name: 'Ethereum',
    symbol: 'ETH',
    summary: 'Plataforma de contratos inteligentes y aplicaciones descentralizadas.',
  },
  solana: {
    name: 'Solana',
    symbol: 'SOL',
    summary: 'Red de alto rendimiento enfocada en baja latencia y comisiones reducidas.',
  },
};

export interface FetchCryptosOptions {
  simulateEmpty?: boolean;
}

export async function fetchCryptoPrices(
  options: FetchCryptosOptions = {}
): Promise<CryptoItem[]> {
  if (options.simulateEmpty) {
    return [];
  }

  const response = await fetch(COINGECKO_URL);

  if (!response.ok) {
    throw new Error(`Error al consultar CoinGecko (HTTP ${response.status}).`);
  }

  const rawJson: unknown = await response.json();
  const parsed = coingeckoResponseSchema.safeParse(rawJson);

  if (!parsed.success) {
    throw new Error('La respuesta de CoinGecko no cumple con el formato esperado.');
  }

  const items: CryptoItem[] = [];

  for (const id of SUPPORTED_CRYPTO_IDS) {
    const usdPrice = parsed.data[id]?.usd;
    if (typeof usdPrice === 'number') {
      items.push({
        id,
        name: CRYPTO_META[id].name,
        symbol: CRYPTO_META[id].symbol,
        priceUsd: usdPrice,
        summary: CRYPTO_META[id].summary,
      });
    }
  }

  return items;
}