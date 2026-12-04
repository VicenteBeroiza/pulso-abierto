export const SUPPORTED_CRYPTO_IDS = ['bitcoin', 'ethereum', 'solana'] as const;

export type CryptoId = (typeof SUPPORTED_CRYPTO_IDS)[number];

export function isValidCryptoId(value: string | undefined): value is CryptoId {
  return Boolean(value && SUPPORTED_CRYPTO_IDS.includes(value as CryptoId));
}

export interface CryptoItem {
  id: CryptoId;
  name: string;
  symbol: string;
  priceUsd: number;
  summary: string;
}

export type QueryStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export type SortOption = 'default' | 'price-desc' | 'price-asc';