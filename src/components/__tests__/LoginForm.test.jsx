import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import LoginForm from '../LoginForm';

// Mock de API
vi.mock('../../api/auth', () => ({
  loginUser: vi.fn(),
}));

// Mock de AuthContext
const mockLogin = vi.fn();
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ login: mockLogin }),
}));

describe('LoginForm', () => {
  it('renderiza los campos de entrada y el botón', () => {
    render(<LoginForm />, { wrapper: MemoryRouter });
    expect(screen.getByPlaceholderText(/Usuario/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Contraseña/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Entrar/i })).toBeInTheDocument();
  });

  it('muestra error si los campos están vacíos al enviar', async () => {
    render(<LoginForm />, { wrapper: MemoryRouter });
    fireEvent.click(screen.getByRole('button', { name: /Entrar/i }));
    expect(await screen.findByText(/Usuario y contraseña son obligatorios/i)).toBeInTheDocument();
  });

  it('llama a loginUser y navega al enviar datos válidos', async () => {
    const { loginUser } = await import('../../api/auth');
    loginUser.mockResolvedValueOnce({ token: 'fakeToken' });

    render(<LoginForm />, { wrapper: MemoryRouter });

    fireEvent.change(screen.getByPlaceholderText(/Usuario/i), { target: { value: 'test', name: 'username' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '1234', name: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: /Entrar/i }));

    expect(loginUser).toHaveBeenCalledWith({ username: 'test', password: '1234' });
  });

  it('muestra error si la API falla', async () => {
    const { loginUser } = await import('../../api/auth');
    loginUser.mockRejectedValueOnce(new Error('API error'));

    render(<LoginForm />, { wrapper: MemoryRouter });

    fireEvent.change(screen.getByPlaceholderText(/Usuario/i), { target: { value: 'test', name: 'username' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '1234', name: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: /Entrar/i }));

    expect(await screen.findByText(/Credenciales inválidas o error de red/i)).toBeInTheDocument();
  });
});
