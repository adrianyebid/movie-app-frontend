import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import FavoriteMovieCard from '../FavoriteMovieCard'

// 🔹 Simulamos las funciones de API
vi.mock('../../api/movies', () => ({
  updateMovie: vi.fn(() => Promise.resolve({ id: 1, title: 'Updated Movie' })),
  deleteMovie: vi.fn(() => Promise.resolve())
}))

describe('FavoriteMovieCard', () => {
  const mockMovie = {
    id: 1,
    title: 'Inception',
    year: 2010,
    genre: 'Sci-Fi',
    director: 'Christopher Nolan',
    notes: 'Película increíble',
    userRating: 5,
    watched: true,
    favorite: true,
    posterUrl: 'https://example.com/poster.jpg',
  }

  const onUpdate = vi.fn()
  const onDelete = vi.fn()

  it('muestra los datos del componente correctamente', () => {
    render(<FavoriteMovieCard movie={mockMovie} onUpdate={onUpdate} onDelete={onDelete} />)

    expect(screen.getByText('Inception')).toBeInTheDocument()
    expect(screen.getByText('2010 • Sci-Fi')).toBeInTheDocument()
    expect(screen.getByText(/Película increíble/)).toBeInTheDocument()
    expect(screen.getByText('Vista')).toBeInTheDocument()
    expect(screen.getByText('Favorita')).toBeInTheDocument()
    expect(screen.getByText('5/5')).toBeInTheDocument()
  })

  it('permite cambiar a modo edición y volver atrás', async () => {
    render(<FavoriteMovieCard movie={mockMovie} onUpdate={onUpdate} onDelete={onDelete} />)

    const editButton = screen.getByText('Editar')
    fireEvent.click(editButton)

    expect(screen.getByPlaceholderText('Notas...')).toBeInTheDocument()

    const cancelButton = screen.getByText('Cancelar')
    fireEvent.click(cancelButton)

    await waitFor(() => {
      expect(screen.queryByPlaceholderText('Notas...')).not.toBeInTheDocument()
    })
  })

  it('llama a la API al guardar cambios', async () => {
    const { updateMovie } = await import('../../api/movies')

    render(<FavoriteMovieCard movie={mockMovie} onUpdate={onUpdate} onDelete={onDelete} />)

    fireEvent.click(screen.getByText('Editar'))
    fireEvent.change(screen.getByPlaceholderText('Notas...'), { target: { value: 'Nueva nota' } })
    fireEvent.click(screen.getByText('Guardar'))

    await waitFor(() => {
      expect(updateMovie).toHaveBeenCalledWith(1, expect.objectContaining({ notes: 'Nueva nota' }))
      expect(onUpdate).toHaveBeenCalled()
    })
  })

  it('llama a la API al eliminar la película', async () => {
    const { deleteMovie } = await import('../../api/movies')

    render(<FavoriteMovieCard movie={mockMovie} onUpdate={onUpdate} onDelete={onDelete} />)

    fireEvent.click(screen.getByText('Eliminar'))

    await waitFor(() => {
      expect(deleteMovie).toHaveBeenCalledWith(1)
      expect(onDelete).toHaveBeenCalledWith(1)
    })
  })
})
