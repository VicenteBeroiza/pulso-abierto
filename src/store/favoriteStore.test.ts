import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from './favoritesStore';

describe('useFavoritesStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  it('agrega y quita favoritos sin mutar el estado anterior', () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    expect(useFavoritesStore.getState().favoriteIds).toEqual(['bitcoin']);

    useFavoritesStore.getState().toggleFavorite('bitcoin');
    expect(useFavoritesStore.getState().favoriteIds).toEqual([]);
  });

  it('persiste selectivamente solo favoriteIds en localStorage', () => {
    useFavoritesStore.getState().toggleFavorite('ethereum');

    const raw = localStorage.getItem('pulso-abierto-favorites');
    expect(raw).not.toBeNull();

    const parsed = JSON.parse(raw as string) as {
      state: { favoriteIds: string[] };
    };
    expect(parsed.state).toEqual({ favoriteIds: ['ethereum'] });
  });
});