import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/details?title=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="flex items-center gap-2 p-4">
      <input
        type="text"
        placeholder="Buscar película por título..."
        className="flex-1 p-2 rounded bg-gray-700 text-white"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700"
      >
        Buscar
      </button>
    </div>
  );
}

export default SearchBar;