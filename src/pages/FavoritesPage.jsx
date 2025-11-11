import { useEffect, useState } from 'react';
import { getMyMovies } from '../api/movies';
import FavoriteMovieCard from '../components/FavoriteMovieCard';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMyMovies()
      .then(setFavorites)
      .catch((err) => {
        console.error('Error al obtener favoritos:', err);
      });
  }, []);

  const handleUpdate = (updatedMovie) => {
    setFavorites((prev) =>
      prev.map((m) => (m.id === updatedMovie.id ? updatedMovie : m))
    );
  };

  const handleDelete = (id) => {
    setFavorites((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">🎥 Mis películas favoritas</h1>
          <button
            onClick={() => navigate('/discover')}
            className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
          >
            Volver a populares
          </button>
        </div>

        {favorites.length === 0 ? (
          <p className="text-gray-400">Aún no has agregado ninguna película.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favorites.map((movie) => (
              <FavoriteMovieCard
                key={movie.id}
                movie={movie}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;