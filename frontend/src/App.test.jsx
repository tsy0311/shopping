import { render, screen, within } from '@testing-library/react';
import { test, expect, vi } from 'vitest';
import App from './App';
import Data from './data.json';

test('renders the existing categories, deal and product catalog without an unused backend request', () => {
  const fetchSpy = vi.spyOn(globalThis, 'fetch');
  try {
    const { container } = render(<App />);
    expect(screen.getByRole('heading', { name: /biggest sales/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Top Deals Now' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'All Products' })).toBeInTheDocument();
    expect(screen.getByText('Mobile', { exact: true })).toBeInTheDocument();
    const groups = container.querySelectorAll('.products-list');
    expect(groups).toHaveLength(2);
    expect(within(groups[0]).getAllByRole('button', { name: 'Add to Cart' })).toHaveLength(Data.deals.length);
    expect(within(groups[1]).getAllByRole('button', { name: 'Add to Cart' })).toHaveLength(Data.allProducts.length);
    expect(fetchSpy).not.toHaveBeenCalled();
  } finally {
    fetchSpy.mockRestore();
  }
});
