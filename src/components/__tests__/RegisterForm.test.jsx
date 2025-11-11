// src/components/__tests__/RegisterForm.test.jsx
import { vi } from 'vitest';

// Mock parcial de react-router-dom **antes** de importar el componente
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate, // devolvemos nuestro mock
    MemoryRouter: actual.MemoryRouter, // para los renders
  };
});

import { render, screen, fireEvent } from '@testing-library/react';
import RegisterForm from '../RegisterForm';
import { registerUser } from '../../api/auth';
import React from 'react';

// Mock de la API
vi.mock('../../api/auth');

describe('RegisterForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('llama a registerUser y navega si los datos son correctos', async () => {
    registerUser.mockResolvedValueOnce({});

    render(
      <RegisterForm />,
      { wrapper: ({ children }) => <React.StrictMode>{children}</React.StrictMode> }
    );

    fireEvent.change(screen.getByPlaceholderText(/Usuario/i), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByPlaceholderText(/Correo electrónico/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '1234' } });

    fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }));

    // Esperamos a que se llame a la API y luego a navigate
    await screen.findByText(/Registrarse/i); // fuerza el re-render

    expect(registerUser).toHaveBeenCalledWith({
      username: 'testuser',
      email: 'test@example.com',
      password: '1234',
    });

    expect(mockNavigate).toHaveBeenCalledWith('/login'); // ahora sí debería pasar
  });
});
