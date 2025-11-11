import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import MovieDetailsPage from '../MovieDetailsPage';
import * as discoverApi from '../../api/discover';
import * as moviesApi from '../../api/movies';
import { AuthProvider } from '../../context/AuthContext';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '@testing-library/jest-dom';
import { vi, describe, beforeEach, test, expect } from 'vitest';

vi.mock('../../api/discover');
vi.mock('../../api/movies');

const mockMovie = {
  title: 'Test Movie',
  year: 2023,
  genre: 'Action',
  director: 'Director Name',
  plot: 'Some plot description',
  posterUrl: '/poster.jpg',
};

describe('MovieDetailsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderWithProviders = (titleQuery = 'Test Movie') => {
    render(
      <MemoryRouter initialEntries={[`/movie?title=${titleQuery}`]}>
        <AuthProvider>
          <Routes>
            <Route path="/movie" element={<MovieDetailsPage />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  test('muestra los detalles de la película', async () => {
    discoverApi.getMovieDetails.mockResolvedValueOnce(mockMovie);

    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText('Test Movie')).toBeInTheDocument();
      expect(screen.getByText(/2023 • Action/i)).toBeInTheDocument();
      expect(screen.getByText(/Dirigida por Director Name/i)).toBeInTheDocument();
      expect(screen.getByText(/Some plot description/i)).toBeInTheDocument();
    });
  });

  test('agrega la película a favoritos', async () => {
    discoverApi.getMovieDetails.mockResolvedValueOnce(mockMovie);
    moviesApi.addMovieToFavorites.mockResolvedValueOnce({ success: true });

    renderWithProviders();

    const addButton = await screen.findByText('Agregar a favoritos');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Agregada a favoritos')).toBeInTheDocument();
    });
  });
});
