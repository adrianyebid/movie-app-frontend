import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import MovieCard from '../MovieCard';

// Mock de useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

describe('MovieCard', () => {
  const movie = {
    title: 'Avengers: Endgame',
    year: '2019',
    type: 'movie',
    poster: 'https://example.com/poster.jpg',
    imdbId: 'tt4154796',
  };

  beforeEach(() => {
    mockNavigate.mockClear(); // Limpiar mock antes de cada test
  });

  it('renderiza correctamente los datos de la película', () => {
    render(<MovieCard {...movie} />);

    expect(screen.getByText(movie.title)).toBeInTheDocument();
    expect(screen.getByText(`${movie.year} • ${movie.type}`)).toBeInTheDocument();
    const img = screen.getByAltText(movie.title);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', movie.poster);
  });

  it('navega a /details con el título codificado al hacer click', () => {
    render(<MovieCard {...movie} />);

    const card = screen.getByRole('img', { name: movie.title }).parentElement;
    fireEvent.click(card);

    expect(mockNavigate).toHaveBeenCalledWith(`/details?title=${encodeURIComponent(movie.title)}`);
  });
});
