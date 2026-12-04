import { Link } from 'react-router-dom';
import { FavoriteButton } from './FavoriteButton';
import type { CryptoItem } from '../types/crypto';

interface CryptoCardProps {
  crypto: CryptoItem;
  isHighlighted: boolean;
  onToggleHighlight: (id: CryptoItem['id']) => void;
}

export function CryptoCard({
  crypto,
  isHighlighted,
  onToggleHighlight,
}: CryptoCardProps) {
  return (
    <article data-highlighted={isHighlighted ? 'true' : 'false'}>
      <header>
        <h2>{crypto.name}</h2>
        <span>{crypto.symbol}</span>
      </header>

      <p>
        Precio USD: <strong>${crypto.priceUsd.toLocaleString('en-US')}</strong>
      </p>

      {isHighlighted && (
        <p>
          <strong>[Marcada]</strong> Registro destacado en esta sesión.
        </p>
      )}

      <div>
        <button
          type="button"
          onClick={() => onToggleHighlight(crypto.id)}
          aria-pressed={isHighlighted}
        >
          {isHighlighted ? 'Quitar marca' : 'Marcar'}
        </button>

        <FavoriteButton cryptoId={crypto.id} />

        <Link to={`/criptomonedas/${crypto.id}`}>Ver detalle</Link>
      </div>
    </article>
  );
}