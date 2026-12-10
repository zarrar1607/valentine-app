import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('responds to the Valentine buttons', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'No' }));
  expect(screen.getByRole('button', { name: 'Are you sure?' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
  expect(screen.getByRole('heading', { name: /yay/i })).toBeInTheDocument();
});
