import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import DiscoverPage from '../DiscoverPage';
import * as api from '../../api/discover';
import { AuthProvider } from '../../context/AuthContext';
import '@testing-library/jest-dom';
import { vi, beforeEach, describe, test, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../api/discover');

const mockMovies = [
  { imdbId: '1', title: 'Movie 1' },
  { imdbId: '2', title: 'Movie 2' },
];

describe('DiscoverPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.getPopularMovies.mockResolvedValue([]);
  });

  const renderWithProviders = () =>
    render(
      <MemoryRouter>
        <AuthProvider>
          <DiscoverPage />
        </AuthProvider>
      </MemoryRouter>
    );

  test('renderiza Navbar, SearchBar y botones de géneros', async () => {
    renderWithProviders();

    await waitFor(() => {});

    expect(screen.getByPlaceholderText(/buscar película/i)).toBeInTheDocument();
    expect(screen.getByText(/Action/i)).toBeInTheDocument();
    expect(screen.getByText(/Comedy/i)).toBeInTheDocument();
    expect(screen.getByText(/Drama/i)).toBeInTheDocument();
    expect(screen.getByText(/Horror/i)).toBeInTheDocument();
    expect(screen.getByText(/Romance/i)).toBeInTheDocument();
  });

  test('llama a getPopularMovies al cargar con género inicial', async () => {
    api.getPopularMovies.mockResolvedValueOnce(mockMovies);

    renderWithProviders();

    await waitFor(() => {
      expect(api.getPopularMovies).toHaveBeenCalledWith('action');
    });

    expect(screen.getByText('Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Movie 2')).toBeInTheDocument();
  });

  test('cambia de género y vuelve a llamar a la API', async () => {
    api.getPopularMovies.mockResolvedValueOnce(mockMovies);

    renderWithProviders();

    api.getPopularMovies.mockResolvedValueOnce([{ imdbId: '3', title: 'Comedy Movie' }]);
    fireEvent.click(screen.getByText(/Comedy/i));

    await waitFor(() => {
      expect(api.getPopularMovies).toHaveBeenCalledWith('comedy');
    });

    expect(screen.getByText('Comedy Movie')).toBeInTheDocument();
  });

  test('maneja errores de la API', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    api.getPopularMovies.mockRejectedValueOnce(new Error('API Error'));

    renderWithProviders();

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Error al obtener películas:',
        expect.any(Error)
      );
    });

    consoleErrorSpy.mockRestore();
  });
});
