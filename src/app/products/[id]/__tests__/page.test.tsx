
// src/app/products/[id]/__tests__/page.test.tsx
import { render, screen } from '@testing-library/react';
import ProductDetail from '../page';

jest.mock('next/navigation', () => ({
  notFound: jest.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));
import { notFound as mockedNotFound } from 'next/navigation';

function mockFetchOk(body: any, status = 200) {
  const json = jest.fn().mockResolvedValue(body);
  const res = { ok: true, status, json } as unknown as Response;
  (global as any).fetch = jest.fn().mockResolvedValue(res);
}

function mockFetchNotOk(status = 500, body: any = {}) {
  const json = jest.fn().mockResolvedValue(body);
  const res = { ok: false, status, json } as unknown as Response;
  (global as any).fetch = jest.fn().mockResolvedValue(res);
}

describe('ProductDetail page (Server Component)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('invalid id (NaN) calls notFound() and throws', async () => {
    await expect(
      ProductDetail({ params: { id: 'abc' } } as any)
    ).rejects.toThrow('NEXT_NOT_FOUND');

    expect((mockedNotFound as unknown as jest.Mock).mock.calls.length).toBe(1);
  });

  test('res.status === 404 calls notFound() and throws', async () => {
    const json = jest.fn().mockResolvedValue({});
    (global as any).fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json,
    } as unknown as Response);

    await expect(
      ProductDetail({ params: { id: '7' } } as any)
    ).rejects.toThrow('NEXT_NOT_FOUND');

    expect((mockedNotFound as unknown as jest.Mock).mock.calls.length).toBe(1);
  });

  test('res.ok === false renders error block with status', async () => {
    mockFetchNotOk(503);

    const ui = await ProductDetail({ params: { id: '5' } } as any);
    const { container } = render(ui);

    const error = screen.getByTestId('error');
    expect(error).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: /Failed to load product/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/Status:\s*503/i)).toBeInTheDocument();

    expect(container.querySelector('article.detail')).toBeNull();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  test('success: uses thumbnail and renders details', async () => {
    mockFetchOk({
      id: 10,
      title: 'iPhone 15',
      price: 999.5,
      category: 'smartphones',
      description: 'A great phone',
      stock: 42,
      brand: 'Apple',
      sku: 'IP-15-256',
      thumbnail: 'https://example.com/iphone.jpg',
      images: ['https://example.com/iphone-1.jpg'],
    });

    const ui = await ProductDetail({ params: { id: '10' } } as any);
    const { container } = render(ui);

    const heading = screen.getByRole('heading', { level: 2, name: /iPhone 15/i });
    expect(heading).toBeInTheDocument();
    expect(screen.getByText(/smartphones/i)).toBeInTheDocument();
    expect(screen.getByText(/A great phone/i)).toBeInTheDocument();
    expect(screen.getByText('₹999.50')).toBeInTheDocument();
    expect(screen.getByText(/stock:\s*42/i)).toBeInTheDocument();
    expect(screen.getByText(/brand:\s*apple/i)).toBeInTheDocument();
    expect(screen.getByText(/sku:\s*ip-15-256/i)).toBeInTheDocument();

    const img = container.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('https://example.com/iphone.jpg');
    expect(img.getAttribute('alt')).toBe('iPhone 15');
  });

  test('success: falls back to images[0] when thumbnail is empty', async () => {
    mockFetchOk({
      id: 11,
      title: 'Pixel 9',
      price: 799,
      category: 'smartphones',
      description: 'Flagship by Google',
      stock: 15,
      brand: 'Google',
      sku: 'PX-9',
      thumbnail: '', 
      images: ['https://example.com/pixel.jpg'],
    });

    const ui = await ProductDetail({ params: { id: '11' } } as any);
    const { container } = render(ui);

    const img = container.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('https://example.com/pixel.jpg');
    expect(img.getAttribute('alt')).toBe('Pixel 9');
    expect(screen.getByText('₹799.00')).toBeInTheDocument();
  });

  test('success: falls back to placeholder when no thumbnail and no images', async () => {
    mockFetchOk({
      id: 12,
      title: 'Generic Product',
      price: 123.4,
      category: 'misc',
      description: 'No images available',
      stock: undefined,
      brand: 'Acme',
      sku: 'GP-001',
      thumbnail: '', 
      images: [],    
    });

    const ui = await ProductDetail({ params: { id: '12' } } as any);
    const { container } = render(ui);

    const img = container.querySelector('img')!;
    expect(img.getAttribute('src')).toBe(
      'https://via.placeholder.com/500x320?text=Product'
    );
    expect(img.getAttribute('alt')).toBe('Generic Product');

    expect(screen.getByText('₹123.40')).toBeInTheDocument();
    expect(screen.queryByText(/stock:/i)).not.toBeInTheDocument();
    expect(screen.getByText(/brand:\s*acme/i)).toBeInTheDocument();
    expect(screen.getByText(/sku:\s*gp-001/i)).toBeInTheDocument();
  });
});
