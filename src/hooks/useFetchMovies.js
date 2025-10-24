import { useState, useEffect } from 'react';
import { fetchMovies } from '../utils/api';

function useFetchMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getMovies = async () => {
      try {
        const data = await fetchMovies();
        setMovies(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch movies');
        setLoading(false);
      }
    };
    getMovies();
  }, []);

  return { movies, loading, error };
}

export default useFetchMovies;