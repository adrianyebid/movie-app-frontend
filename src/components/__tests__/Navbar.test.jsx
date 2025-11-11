import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../NavBar';
import { useAuth } from '../../context/AuthContext';
import { vi } from 'vitest';

// Mock del hook useAuth
vi.mock('../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

describe('Navbar', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('muestra solo el logo si el usuario no está autenticado', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, logout: vi.fn() });

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('🎬 MovieApp')).toBeInTheDocument();
    expect(screen.queryByText('Populares')).not.toBeInTheDocument();
    expect(screen.queryByText('Favoritos')).not.toBeInTheDocument();
    expect(screen.queryByText('Cerrar sesión')).not.toBeInTheDocument();
  });

  it('muestra links y botón de logout si el usuario está autenticado', () => {
    const mockLogout = vi.fn();
    useAuth.mockReturnValue({ isAuthenticated: true, logout: mockLogout });

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('🎬 MovieApp')).toBeInTheDocument();
    expect(screen.getByText('Populares')).toBeInTheDocument();
    expect(screen.getByText('Favoritos')).toBeInTheDocument();
    const logoutButton = screen.getByText('Cerrar sesión');
    expect(logoutButton).toBeInTheDocument();

    // Probar que el logout se llama al hacer click
    fireEvent.click(logoutButton);
    expect(mockLogout).toHaveBeenCalled();
  });
});
