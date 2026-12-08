import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the greeting and increments the counter from five', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Hello World!' })).toBeInTheDocument();
  expect(screen.getByText('5')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Increment' }));

  expect(screen.getByText('6')).toBeInTheDocument();
});

test('filters produce by category and normalized search text', () => {
  render(<App />);

  const results = screen.getByRole('list', { name: 'Produce results' });
  const categoryFilter = screen.getByRole('combobox', {
    name: 'Filter by category'
  });
  const search = screen.getByRole('textbox', { name: 'Search produce' });

  fireEvent.change(categoryFilter, { target: { value: 'Vegetable' } });
  expect(within(results).getAllByRole('listitem')).toHaveLength(3);
  expect(within(results).queryByText(/Apple/)).not.toBeInTheDocument();

  fireEvent.change(search, { target: { value: '  broC  ' } });
  expect(within(results).getAllByRole('listitem')).toHaveLength(1);
  expect(within(results).getByText('Broccoli - Vegetable')).toBeInTheDocument();
});

test('searches names without regard to case or surrounding whitespace', () => {
  render(<App />);

  fireEvent.change(screen.getByRole('textbox', { name: 'Search produce' }), {
    target: { value: '  APPLE  ' }
  });

  expect(screen.getByText('Apple - Fruit')).toBeInTheDocument();
  expect(screen.queryByText('Banana - Fruit')).not.toBeInTheDocument();
});
