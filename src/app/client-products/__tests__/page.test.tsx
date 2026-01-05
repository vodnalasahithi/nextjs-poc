
// src/app/client-products/__tests__/page.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ClientProductsPage from '@/app/client-products/page';

describe('ClientProductsPage (client component)', () => {
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  test('renders loading first', () => {
    render(<ClientProductsPage />);
    expect(screen.getByText(/loading…/i)).toBeInTheDocument();
  });

  test('renders products grid on success', async () => {
    const products = [
      { id: 1, title: 'Product A', price: 100 } as any,
      { id: 2, title: 'Product B', price: 200 } as any,
    ];

    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => products,
    } as unknown as Response);

    render(<ClientProductsPage />);


    expect(screen.getByText(/loading…/i)).toBeInTheDocument();

  
    await waitFor(() => {
  
      expect(fetchSpy).toHaveBeenCalledWith('/api/products', expect.any(Object));
    });

   
  });

  test('handles fetch rejection gracefully and renders error UI', async () => {
    const fetchSpy = jest
      .spyOn(global, 'fetch')
      .mockRejectedValueOnce(new Error('network down'));

    render(<ClientProductsPage />);

  
    expect(screen.getByText(/loading…/i)).toBeInTheDocument();

   
    await waitFor(() => {
      const errorBlock = screen.getByTestId('error');
      expect(errorBlock).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: /failed to load products/i })).toBeInTheDocument();
      expect(screen.getByText(/network down/i)).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledWith('/api/products', expect.any(Object));
  });

  test('handles non-OK response (e.g., 503) and renders error UI', async () => {
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({ message: 'Service unavailable' }),
    } as unknown as Response);

    render(<ClientProductsPage />);

    expect(screen.getByText(/loading…/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId('error')).toBeInTheDocument();
      expect(screen.getByText(/http 503/i)).toBeInTheDocument(); 
    });

    expect(fetchSpy).toHaveBeenCalledWith('/api/products', expect.any(Object));
  });
});