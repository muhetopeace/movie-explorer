import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, onAddFavorite, onRemoveFavorite, isFav }) {
  const id = movie.id;
  const image =
    movie?.image?.medium ||
    movie?.image?.original ||
    "https://via.placeholder.com/210x295?text=No+Image";

  return (
    <article className="bg-gray-300 dark:bg-slate-800 rounded shadow p-3 flex flex-col">
      <Link to={`/movie/${id}`} className="block">
        <img
          src={image}
          alt={movie?.name}
          className="w-full h-56 object-cover rounded"
        />
        <h3 className="mt-2 font-semibold">{movie?.name}</h3>
        <div className="text-sm text-gray-600 dark:text-gray-300">
          {(movie?.genres || []).slice(0, 2).join(", ")}
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between pt-2">
        <button
          onClick={(e) => {
            e.preventDefault(); // avoid nav when inside Link
            isFav ? onRemoveFavorite(movie.id) : onAddFavorite(movie);
          }}
          className={`text-2xl transition-transform duration-150 ${
            isFav ? "text-red-500" : "text-gray-400 hover:text-red-500"
          }`}
          title={isFav ? "Remove from Favorites" : "Add to Favorites"}
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </article>
  );
}
