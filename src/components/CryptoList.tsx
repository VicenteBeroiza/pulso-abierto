import { CryptoCard } from './CryptoCard';
import type { CryptoId, CryptoItem } from '../types/crypto';

interface CryptoListProps {
  cryptos: CryptoItem[];
  highlightedIds: CryptoId[];
  onToggleHighlight: (id: CryptoId) => void;
}

export function CryptoList({
  cryptos,
  highlightedIds,
  onToggleHighlight,
}: CryptoListProps) {
  return (
    <section aria-label="Listado de criptomonedas">
      <p>Resultados visibles: {cryptos.length}</p>

      <div>
        {cryptos.map((crypto) => (
          <CryptoCard
            key={crypto.id}
            crypto={crypto}
            isHighlighted={highlightedIds.includes(crypto.id)}
            onToggleHighlight={onToggleHighlight}
          />
        ))}
      </div>
    </section>
  );
}