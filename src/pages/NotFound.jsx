import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">404 - Página no encontrada</h1>
      <button
        onClick={() => navigate('/discover')}
        className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
      >
        Volver a inicio
      </button>
    </div>
  );
}

export default NotFound;
