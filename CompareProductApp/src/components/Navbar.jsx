import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <nav className="bg-gray-950 p-4 flex items-center justify-between">
      <h1 className="text-white font-bold text-xl">Product Finder</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 w-1/2">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full px-4 py-2 rounded-xl bg-gray-800 text-white outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          type="submit"
          className="bg-white text-black px-4 py-2 rounded-xl font-semibold"
        >
          Search
        </button>
      </form>
    </nav>
  );
}