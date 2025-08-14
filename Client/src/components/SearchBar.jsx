import { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 w-full"
    >
      <input
        type="text"
        placeholder="Enter UK city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="p-3 rounded border border-gray-300 shadow-sm w-full sm:max-w-md"
      />
      <button
        type="submit"
        className="w-full sm:w-auto bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition font-semibold"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
