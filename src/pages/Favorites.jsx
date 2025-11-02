import React from 'react';
import useFavorites from '../hooks/useFavorites';
import MovieCard from '../components/MovieCard';

export default function Favorites() {
  const { favorites, removeFavorite, isFavorite } = useFavorites();

  if (!favorites || favorites.length === 0) return <p>You have 0 favorite movies.</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Your Favorites</h2>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {favorites.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            onAddFavorite={() => {}}
            onRemoveFavorite={removeFavorite}
            isFav={isFavorite(m.id)}
          />
        ))}
      </div>
    </div>
  );
}
