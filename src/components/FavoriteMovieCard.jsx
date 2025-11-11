import { useState, useEffect } from 'react';
import { updateMovie, deleteMovie } from '../api/movies';
import {
  ChatBubbleBottomCenterTextIcon,
  StarIcon,
  EyeIcon,
  HeartIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

function FavoriteMovieCard({ movie, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    notes: movie.notes || '',
    userRating: movie.userRating ?? 3,
    watched: movie.watched || false,
    favorite: movie.favorite || false,
  });

  useEffect(() => {
    setForm({
      notes: movie.notes || '',
      userRating: movie.userRating ?? 3,
      watched: movie.watched || false,
      favorite: movie.favorite || false,
    });
  }, [movie]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleUpdate = async () => {
    try {
      const updated = await updateMovie(movie.id, form);
      onUpdate(updated);
      setEditing(false);
    } catch (err) {
      console.error('Error al actualizar:', err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMovie(movie.id);
      onDelete(movie.id);
    } catch (err) {
      console.error('Error al eliminar:', err);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden p-4 space-y-3 sm:flex sm:gap-4 sm:items-start">
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="w-full h-64 object-cover rounded sm:w-40 sm:h-auto"
      />

      <div className="flex-1 space-y-2">
        <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
        <p className="text-sm text-gray-400">
          {movie.year} • {movie.genre}
        </p>
        <p className="italic text-sm text-gray-500">Dirigida por {movie.director}</p>

        {editing ? (
          <div className="space-y-2 mt-2">
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Notas..."
              className="w-full p-2 rounded bg-gray-700 text-white"
              maxLength={500}
            />
            <input
              type="number"
              name="userRating"
              value={form.userRating}
              onChange={handleChange}
              min={1}
              max={5}
              className="w-full p-2 rounded bg-gray-700 text-white"
            />
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  name="watched"
                  checked={form.watched}
                  onChange={handleChange}
                />
                Vista
              </label>
              <label className="flex items-center gap-2 text-white">
                <input
                  type="checkbox"
                  name="favorite"
                  checked={form.favorite}
                  onChange={handleChange}
                />
                Favorita
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={handleUpdate} className="bg-green-600 px-3 py-1 rounded text-white">
                Guardar
              </button>
              <button onClick={() => setEditing(false)} className="bg-gray-600 px-3 py-1 rounded text-white">
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <>
            {movie.notes && (
              <p className="text-sm text-gray-300 flex items-center gap-1">
                <ChatBubbleBottomCenterTextIcon className="w-4 h-4 text-gray-400" />
                {movie.notes}
              </p>
            )}
            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mt-1">
              <span className="flex items-center gap-1">
                {movie.watched ? (
                  <EyeIcon className="w-4 h-4 text-green-500" />
                ) : (
                  <ClockIcon className="w-4 h-4 text-yellow-500" />
                )}
                {movie.watched ? 'Vista' : 'No vista'}
              </span>
              <span className="flex items-center gap-1">
                <HeartIcon className={`w-4 h-4 ${movie.favorite ? 'text-red-500' : 'text-gray-500'}`} />
                {movie.favorite ? 'Favorita' : 'No favorita'}
              </span>
              <span className="flex items-center gap-1">
                <StarIcon className="w-4 h-4 text-yellow-400" />
                {(movie.userRating ?? '—')}/5
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              <button onClick={() => setEditing(true)} className="bg-blue-600 px-3 py-1 rounded text-white">
                Editar
              </button>
              <button onClick={handleDelete} className="bg-red-600 px-3 py-1 rounded text-white">
                Eliminar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default FavoriteMovieCard;