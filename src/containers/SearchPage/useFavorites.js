import { useState, useEffect, useCallback } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('buytools-favorites') || []);
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('buytools-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback(id => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback(
    id => favorites.includes(id),
    [favorites]
  );

  return { favorites, isFavorite, toggleFavorite };
};

export default useFavorites;