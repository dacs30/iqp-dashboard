import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the GitHub link in the app bar', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument();
});
