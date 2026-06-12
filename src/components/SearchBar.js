import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex gap-2 p-4">
      <input
        className="border p-2 text-black"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4"
        onClick={() => onSearch(query)}
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;