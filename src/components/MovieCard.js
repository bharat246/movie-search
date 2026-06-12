import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, addToFavorites }) {
  return (
    <div className="border p-2 rounded shadow">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-80 object-cover cursor-pointer"
        />
      </Link>

      <h2 className="text-lg font-bold mt-2">
        {movie.Title}
      </h2>

      <p>{movie.Year}</p>

      <div className="flex gap-2 mt-3">
        <Link
          to={`/movie/${movie.imdbID}`}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Details
        </Link>

        <button
          onClick={() => addToFavorites(movie)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          ❤️ Favorite
        </button>
      </div>
    </div>
  );
}

export default MovieCard;