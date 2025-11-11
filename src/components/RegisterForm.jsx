import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';

function RegisterForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const validate = () => {
    if (!form.username || !form.email || !form.password) {
      return 'Todos los campos son obligatorios';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return 'Correo inválido';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await registerUser(form);
      navigate('/login');
    } catch (err) {
      setError('Error al registrar. Verifica los datos.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-sm bg-gray-800 p-6 rounded-lg shadow-md space-y-6">
        <h2 className="text-center text-2xl font-bold text-white">Registro</h2>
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
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={form.email}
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
            Registrarse
          </button>
        </form>
        <p className="text-center text-sm text-gray-400">
          ¿Ya tienes cuenta?{' '}
          <a href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}

export default RegisterForm;