// src/pages/Home.jsx
import React, { useState } from 'react';
import useFetchMovies from '../hooks/useFetchMovies';
import useFavorites from '../hooks/useFavorites';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import { FaHeart, FaRegHeart } from "react-icons/fa";

function Home() {
  const { movies = [], loading, error } = useFetchMovies();
  // remove `favorites` here because it was not used in this file
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Defensive: ensure movies is an array
  const categories = [...new Set((movies || []).flatMap((movie) => movie.genres || []))];

  const filteredMovies = (movies || []).filter((movie) => {
    const name = (movie?.name || '').toLowerCase();
    const matchesSearch = name.includes((searchTerm || '').toLowerCase());
    const matchesCategory = selectedCategory ? (movie?.genres || []).includes(selectedCategory) : true;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="home p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4"> Movie Explorer</h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      {filteredMovies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className="movie-list grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => {
            const fav = isFavorite(movie.id);
            return (
              <div key={movie.id} className="relative">
                <MovieCard
                  movie={movie}
                  onAddFavorite={addFavorite}
                  onRemoveFavorite={removeFavorite}
                  isFav={fav}
                />

                <button
                  onClick={() => (fav ? removeFavorite(movie.id) : addFavorite(movie))}
                  className="absolute top-2 right-2 text-2xl"
                  aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {fav ? <FaHeart className="text-red-600" /> : <FaRegHeart className="text-gray-400" />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Home;
