import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [query, setQuery] = useState("batman");
  const [page, setPage] = useState(1);

  // Load favorites from localStorage
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  // Save favorites
  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Default listing
  useEffect(() => {
    handleSearch("batman", 1);
  }, []);

  const handleSearch = async (
    searchQuery = query,
    pageNumber = 1
  ) => {
    const data = await searchMovies(
      searchQuery,
      pageNumber
    );

    if (data.Response === "True") {
      setMovies(data.Search);
      setQuery(searchQuery);
    } else {
      setMovies([]);
    }
  };

  const addToFavorites = (movie) => {
    const exists = favorites.find(
      (item) => item.imdbID === movie.imdbID
    );

    if (exists) {
      alert("Already added to favorites");
      return;
    }

    setFavorites([...favorites, movie]);
  };

  const nextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    handleSearch(query, newPage);
  };

  const prevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      handleSearch(query, newPage);
    }
  };

  return (
    <div className="p-4">
      <SearchBar
        onSearch={(q) => {
          setPage(1);
          handleSearch(q, 1);
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            addToFavorites={addToFavorites}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={prevPage}
          className="bg-gray-700 px-4 py-2 rounded"
        >
          Previous
        </button>

        <span className="px-4 py-2">
          Page {page}
        </span>

        <button
          onClick={nextPage}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Next
        </button>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Favorite Movies
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {favorites.map((movie) => (
          <div
            key={movie.imdbID}
            className="border p-2 rounded"
          >
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-60 object-cover"
            />
            <h3 className="mt-2">
              {movie.Title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;