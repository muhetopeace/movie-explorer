import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieById } from '../utils/api';

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      try {
        const data = await fetchMovieById(id);
        setMovie(data);
        setLoading(false);
      } catch {
        setError('Failed to fetch movie details');
        setLoading(false);
      }
    };
    getMovie();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="movie-details">
      <h2>{movie.name}</h2>
      <img
        src={movie.image?.original || 'placeholder.jpg'}
        alt={movie.name}
      />
      <p>{movie.summary}</p>
      <p><strong>Genres:</strong> {movie.genres.join(', ')}</p>
      <p><strong>Rating:</strong> {movie.rating.average || 'N/A'}</p>
    </div>
  );
}

export default MovieDetails;
