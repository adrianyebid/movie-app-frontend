// src/components/__tests__/SearchBar.test.jsx
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

// Mock de react-router-dom **antes** de importar SearchBar
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import SearchBar from '../SearchBar';

describe('SearchBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza input y botón', () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText(/Buscar película/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Buscar/i })).toBeInTheDocument();
  });

  test('actualiza el valor del input al escribir', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/Buscar película/i);
    fireEvent.change(input, { target: { value: 'Avengers' } });
    expect(input.value).toBe('Avengers');
  });

  test('navega al presionar Enter con texto válido', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/Buscar película/i);
    fireEvent.change(input, { target: { value: 'Avengers' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(mockNavigate).toHaveBeenCalledWith('/details?title=Avengers');
  });

  test('navega al hacer clic en el botón con texto válido', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/Buscar película/i);
    const button = screen.getByRole('button', { name: /Buscar/i });
    fireEvent.change(input, { target: { value: 'Batman' } });
    fireEvent.click(button);
    expect(mockNavigate).toHaveBeenCalledWith('/details?title=Batman');
  });

  test('no navega si el input está vacío o solo con espacios', () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/Buscar película/i);
    const button = screen.getByRole('button', { name: /Buscar/i });

    // input vacío
    fireEvent.click(button);
    expect(mockNavigate).not.toHaveBeenCalled();

    // input solo espacios
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
