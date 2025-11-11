// import { Routes, Route, Navigate } from 'react-router-dom';
// import DiscoverPage from './pages/DiscoverPage';
// import MovieDetailsPage from './pages/MovieDetailsPage';
// import FavoritesPage from './pages/FavoritesPage';
// import RegisterPage from './pages/RegisterPage';
// import LoginPage from './pages/LoginPage';
// import NotFound from './pages/NotFound';
// import { useAuth } from './context/AuthContext';

// function App() {
//   const { isAuthenticated } = useAuth();

//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to={isAuthenticated ? '/discover' : '/login'} />} />
//       <Route path="/register" element={<RegisterPage />} />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/discover" element={isAuthenticated ? <DiscoverPage /> : <Navigate to="/login" />} />
//       <Route path="/details" element={isAuthenticated ? <MovieDetailsPage /> : <Navigate to="/login" />} />
//       <Route path="/favorites" element={isAuthenticated ? <FavoritesPage /> : <Navigate to="/login" />} />
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// export default App;import { Routes, Route, Navigate } from 'react-router-dom';
import { Routes, Route, Navigate } from 'react-router-dom';
import DiscoverPage from './pages/DiscoverPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import FavoritesPage from './pages/FavoritesPage';
import NotFound from './pages/NotFound';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import { useAuth } from './context/AuthContext';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthenticated ? '/discover' : '/login'} />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route
        path="/discover"
        element={isAuthenticated ? <DiscoverPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/details"
        element={isAuthenticated ? <MovieDetailsPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/favorites"
        element={isAuthenticated ? <FavoritesPage /> : <Navigate to="/login" />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;