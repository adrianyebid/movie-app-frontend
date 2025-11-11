import { useEffect, useState } from 'react';
import { getPopularMovies } from '../api/discover';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import Navbar from '../components/Navbar';

const GENRES = ['action', 'comedy', 'drama', 'horror', 'romance'];

function DiscoverPage() {
  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('action');

  useEffect(() => {
  getPopularMovies(selectedGenre)
    .then((data) => {
      setMovies(data);
    })
    .catch((err) => {
      console.error('Error al obtener películas:', err);
    });
}, [selectedGenre]);

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <SearchBar />

      <div className="overflow-x-auto whitespace-nowrap px-4 py-2">
        <div className="inline-flex gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedGenre === genre
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              {genre.charAt(0).toUpperCase() + genre.slice(1)}
            </button>
          ))}
        </div>
    </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbId} {...movie} />
        ))}
      </div>
    </div>
  );
}

export default DiscoverPage;