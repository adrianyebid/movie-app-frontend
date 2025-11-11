import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import FavoritesPage from '../FavoritesPage';
import * as api from '../../api/movies';
import { AuthProvider } from '../../context/AuthContext';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import { vi, describe, beforeEach, test, expect } from 'vitest';

vi.mock('../../api/movies');

const mockFavorites = [
  { id: 1, title: 'Favorite 1' },
  { id: 2, title: 'Favorite 2' },
];

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderWithProviders = () =>
    render(
      <MemoryRouter>
        <AuthProvider>
          <FavoritesPage />
        </AuthProvider>
      </MemoryRouter>
    );

  test('renderiza el título y mensaje de sin favoritos', async () => {
    api.getMyMovies.mockResolvedValueOnce([]);
    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText(/mis películas favoritas/i)).toBeInTheDocument();
      expect(
        screen.getByText(/Aún no has agregado ninguna película/i)
      ).toBeInTheDocument();
    });
  });

  test('muestra los favoritos cargados', async () => {
    api.getMyMovies.mockResolvedValueOnce(mockFavorites);
    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText('Favorite 1')).toBeInTheDocument();
      expect(screen.getByText('Favorite 2')).toBeInTheDocument();
    });
  });
});
