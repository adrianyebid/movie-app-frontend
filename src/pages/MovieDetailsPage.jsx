import { useSearchParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMovieDetails } from '../api/discover';
import { addMovieToFavorites } from '../api/movies';
import Navbar from '../components/Navbar';

function MovieDetailsPage() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title');
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
  if (title) {
    getMovieDetails(title)
      .then(setMovie)
      .catch((err) => {
        console.error(err);
        navigate('/discover');
      });
  }
}, [title, navigate]);

  const handleAddToFavorites = async () => {
    try {
      await addMovieToFavorites(movie.title);
      setAdded(true);
    } catch (err) {
      console.error('Error al agregar a favoritos:', err);
    }
  };

  if (!movie) return null;

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 flex flex-col md:flex-row gap-6">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full md:w-1/3 rounded shadow"
        />
        <div className="flex-1 space-y-4">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-gray-400">{movie.year} • {movie.genre}</p>
          <p className="italic text-sm text-gray-500">Dirigida por {movie.director}</p>
          <p className="text-md mt-4">{movie.plot}</p>

          <div className="mt-6 flex gap-4">
            <button
              onClick={handleAddToFavorites}
              disabled={added}
              className={`px-4 py-2 rounded ${
                added ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {added ? 'Agregada a favoritos' : 'Agregar a favoritos'}
            </button>
            <button
              onClick={() => navigate('/discover')}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
            >
              Volver a populares
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailsPage;