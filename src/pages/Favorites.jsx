import useFavorites from '../hooks/useFavorites';
import MovieCard from '../components/MovieCard';

function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="favorites">
      <h2>Favorite Movies</h2>
      {favorites.length === 0 ? (
        <p>You have 0 favorite movies</p>
      ) : (
        <div className="movie-list">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onAddToFavorites={() => removeFavorite(movie.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;