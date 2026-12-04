import { useMemo, useRef, useState } from 'react';
import { QueryControls } from '../components/QueryControls';
import { StatusBanner } from '../components/StatusBanner';
import { CryptoList } from '../components/CryptoList';

import { fetchCryptoPrices } from '../services/coingecko';
import type { CryptoId, CryptoItem, QueryStatus, SortOption } from '../types/crypto';
import { useFavoritesStore } from '../store/favoritesStore';

export function HomePage() {
  const [cryptos, setCryptos] = useState<CryptoItem[]>([]);
  const [status, setStatus] = useState<QueryStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [highlightedIds, setHighlightedIds] = useState<CryptoId[]>([]);
  const favoriteCount = useFavoritesStore((state) => state.favoriteIds.length);
  const requestCounterRef = useRef<number>(0);

  async function executeQuery(simulateEmpty = false) {
    const currentRequestId = ++requestCounterRef.current;

    setStatus('loading');
    setErrorMessage(null);

    try {
      const data = await fetchCryptoPrices({ simulateEmpty });

      if (currentRequestId !== requestCounterRef.current) {
        return;
      }

      setCryptos(data);
      setStatus(data.length === 0 ? 'empty' : 'success');
    } catch (error) {
      if (currentRequestId !== requestCounterRef.current) {
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : 'Ocurrió un error inesperado al consultar los precios.';
      setErrorMessage(message);
      setStatus('error');
    }
  }

  function handleToggleHighlight(id: CryptoId) {
    setHighlightedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const visibleCryptos = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    const filtered = normalizedQuery
      ? cryptos.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.symbol.toLowerCase().includes(normalizedQuery) ||
            item.id.toLowerCase().includes(normalizedQuery)
        )
      : cryptos;

    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceUsd - a.priceUsd);
    }

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceUsd - b.priceUsd);
    }

    return filtered;
  }, [cryptos, searchTerm, sortBy]);

  const shouldShowFilteredEmpty =
    status === 'success' && cryptos.length > 0 && visibleCryptos.length === 0;

  return (
    <main id="main-content">
      <h1>Pulso Abierto — Monitor de Criptomonedas</h1>

      <p>Favoritos guardados: {favoriteCount}</p>

      <QueryControls
        searchTerm={searchTerm}
        sortBy={sortBy}
        isLoading={status === 'loading'}
        onSearchTermChange={setSearchTerm}
        onSortByChange={setSortBy}
        onFetchPrices={() => void executeQuery(false)}
      />

      <StatusBanner
        status={shouldShowFilteredEmpty ? 'empty' : status}
        errorMessage={errorMessage}
        onRetry={() => void executeQuery(false)}
      />

      {status === 'success' && visibleCryptos.length > 0 && (
        <CryptoList
          cryptos={visibleCryptos}
          highlightedIds={highlightedIds}
          onToggleHighlight={handleToggleHighlight}
        />
      )}
    </main>
  );
}