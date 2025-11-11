
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-gray-950 text-white p-4 flex justify-between items-center">
      <Link to="/discover" className="text-xl font-bold">🎬 MovieApp</Link>
      {isAuthenticated && (
        <div className="space-x-4">
          <Link to="/discover" className="hover:underline">Populares</Link>
          <Link to="/favorites" className="hover:underline">Favoritos</Link>
          <button onClick={logout} className="hover:underline text-red-400">
            Cerrar sesión
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;