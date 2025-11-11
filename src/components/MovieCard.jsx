import { useNavigate } from 'react-router-dom';

function MovieCard({ title, year, imdbId, type, poster }) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:scale-105 transition"
      onClick={() => navigate(`/details?title=${encodeURIComponent(title)}`)}
    >
      <img src={poster} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-400">{year} • {type}</p>
      </div>
    </div>
  );
}

export default MovieCard;