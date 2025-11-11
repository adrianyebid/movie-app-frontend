import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import React from 'react';
import { AuthProvider, useAuth } from '../AuthContext';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const TestComponent = () => {
  const { token, isAuthenticated, login, logout } = useAuth();
  return (
    <div>
      <span data-testid="token">{token}</span>
      <span data-testid="auth">{isAuthenticated ? 'true' : 'false'}</span>
      <button onClick={() => login('abc123')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  test('inicializa con token nulo si no hay token en localStorage', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    expect(screen.getByTestId('token').textContent).toBe('');
    expect(screen.getByTestId('auth').textContent).toBe('false');
  });

  test('login guarda token y navega', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByText('Login'));
    });

    expect(localStorage.getItem('token')).toBe('abc123');
    expect(screen.getByTestId('token').textContent).toBe('abc123');
    expect(screen.getByTestId('auth').textContent).toBe('true');
    expect(mockNavigate).toHaveBeenCalledWith('/discover');
  });

  test('logout elimina token y navega', async () => {
    localStorage.setItem('token', 'abc123');
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByText('Logout'));
    });

    expect(localStorage.getItem('token')).toBeNull();
    expect(screen.getByTestId('token').textContent).toBe('');
    expect(screen.getByTestId('auth').textContent).toBe('false');
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });
});
