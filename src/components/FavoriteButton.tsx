import { useFavoritesStore } from '../store/favoritesStore';
import type { CryptoId } from '../types/crypto';

interface FavoriteButtonProps {
  cryptoId: CryptoId;
}

export function FavoriteButton({ cryptoId }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore((state) =>
    state.favoriteIds.includes(cryptoId)
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(cryptoId)}
    >
      {isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
    </button>
  );
}