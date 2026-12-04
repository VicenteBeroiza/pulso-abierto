import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import type { SortOption } from '../types/crypto';

const queryFormSchema = z.object({
  searchTerm: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.length >= 2, {
      message: 'Escribe al menos 2 caracteres para filtrar (o déjalo vacío).',
    }),
  sortBy: z.enum(['default', 'price-desc', 'price-asc'], {
    message: 'Selecciona un criterio de ordenamiento válido.',
  }),
});

interface QueryControlsProps {
  searchTerm: string;
  sortBy: SortOption;
  isLoading: boolean;
  onSearchTermChange: (value: string) => void;
  onSortByChange: (value: SortOption) => void;
  onFetchPrices: () => void;
}

export function QueryControls({
  searchTerm,
  sortBy,
  isLoading,
  onSearchTermChange,
  onSortByChange,
  onFetchPrices,
}: QueryControlsProps) {
  const [searchError, setSearchError] = useState<string | null>(null);
  const [sortError, setSortError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = queryFormSchema.safeParse({
      searchTerm,
      sortBy,
    });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setSearchError(fieldErrors.searchTerm?.[0] ?? null);
      setSortError(fieldErrors.sortBy?.[0] ?? null);
      return;
    }

    setSearchError(null);
    setSortError(null);
    onFetchPrices();
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Controles de consulta y filtrado">
      <div>
        <label htmlFor="crypto-search">Buscar criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={searchTerm}
          onChange={(e) => {
            onSearchTermChange(e.target.value);
            if (searchError) setSearchError(null);
          }}
          placeholder="Ej. Bitcoin, ETH, Solana"
          aria-invalid={Boolean(searchError)}
          aria-describedby={searchError ? 'crypto-search-error' : undefined}
        />
        {searchError && (
          <p id="crypto-search-error" role="alert">
            [Atención] {searchError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="crypto-sort">Ordenar resultados</label>
        <select
          id="crypto-sort"
          value={sortBy}
          onChange={(e) => {
            onSortByChange(e.target.value as SortOption);
            if (sortError) setSortError(null);
          }}
          aria-invalid={Boolean(sortError)}
          aria-describedby={sortError ? 'crypto-sort-error' : undefined}
        >
          <option value="default">Orden por defecto</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="price-asc">Precio: menor a mayor</option>
        </select>
        {sortError && (
          <p id="crypto-sort-error" role="alert">
            [Atención] {sortError}
          </p>
        )}
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Consultando...' : 'Consultar precios'}
      </button>
    </form>
  );
}