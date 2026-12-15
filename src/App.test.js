import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

vi.mock('./firebase', () => ({
  auth: {},
  db: {},
  storage: {},
  googleProvider: {},
  updateUserLastLogin: vi.fn(),
}));

test.each(['/', '/signin'])('renders the sign-in form at %s', (path) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
});

test('navigates from sign-in to password recovery', () => {
  window.history.replaceState({}, '', '/signin');
  render(<App />);
  fireEvent.click(screen.getByText('Forgot your password?'));
  expect(window.location.pathname).toBe('/forgot-password');
  expect(screen.getByRole('button', { name: 'Send Reset Email' })).toBeInTheDocument();
});
