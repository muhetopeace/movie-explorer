function MovieCard({ movie, onAddToFavorites }) {
  return (
    <div className="movie-card">
      <img src={movie.image?.medium || 'placeholder.jpg'} alt={movie.name} />
      <h3>{movie.name}</h3>
      <p>{movie.genres.join(', ')}</p>
      <button onClick={() => onAddToFavorites(movie)}>Add to Favorites</button>
      <Link to={`/movie/${movie.id}`}>View Details</Link>
    </div>
  );
}

export default MovieCard;