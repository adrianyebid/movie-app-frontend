import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../api/auth';

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Usuario y contraseña son obligatorios');
      return;
    }

    try {
      const { token } = await loginUser(form);
      login(token);
      navigate('/discover');
    } catch (err) {
      setError('Credenciales inválidas o error de red');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-sm bg-gray-800 p-6 rounded-lg shadow-md space-y-6">
        <h2 className="text-center text-2xl font-bold text-white">Inicia sesión</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={form.username}
            onChange={handleChange}
            className={`w-full rounded-md px-3 py-2 text-white bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 ${
              error ? 'ring-red-500' : 'focus:ring-indigo-500'
            }`}
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            className={`w-full rounded-md px-3 py-2 text-white bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 ${
              error ? 'ring-red-500' : 'focus:ring-indigo-500'
            }`}
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white font-semibold hover:bg-indigo-500"
          >
            Entrar
          </button>
        </form>
        <p className="text-center text-sm text-gray-400">
          ¿No tienes cuenta?{' '}
          <a href="/register" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Regístrate
          </a>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;