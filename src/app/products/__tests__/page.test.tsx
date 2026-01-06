
import { render, screen, within } from '@testing-library/react';
import ProductsPage, { dynamic } from '../page';


function mockFetchOk(body: any, status = 200) {
  const json = jest.fn().mockResolvedValue(body);
  const res = { ok: true, status, json } as unknown as Response;
  (global as any).fetch = jest.fn().mockResolvedValue(res);
  return { res, json };
}

function mockFetchNotOk(status = 500, body: any = {}) {
  const json = jest.fn().mockResolvedValue(body);
  const res = { ok: false, status, json } as unknown as Response;
  (global as any).fetch = jest.fn().mockResolvedValue(res);
  return { res, json };
}

function mockFetchReject(error: Error) {
  (global as any).fetch = jest.fn().mockRejectedValue(error);
}

describe('app/products page (Server Component)', () => {
  test('exports dynamic="force-dynamic"', () => {
    expect(dynamic).toBe('force-dynamic');
  });

  test('renders products grid with ProductCard (names, price, test-ids)', async () => {
    const products = [
      {
        id: 1,
        title: 'iPhone 15',
        price: 999.5,
        category: 'smartphones',
        thumbnail: 'https://example.com/iphone.jpg',
        images: [],
      },
      {
        id: 2,
        title: 'Pixel 9',
        price: 799,
        category: 'smartphones',
        thumbnail: '',
        images: ['https://example.com/pixel.jpg'],
      },
    ];

    mockFetchOk({ products });

    const ui = await ProductsPage();
    render(ui);

    expect(screen.getByTestId('products-grid')).toBeInTheDocument();

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(2);

    {
      const c0 = within(cards[0]);
      expect(c0.getByTestId('product-title')).toHaveTextContent('iPhone 15');
      expect(c0.getByTestId('product-category')).toHaveTextContent(/smartphones/i);
      expect(c0.getByTestId('product-price')).toHaveTextContent('₹999.50');

      const img0 = c0.getByTestId('product-image');
      expect(img0).toHaveAttribute('src', 'https://example.com/iphone.jpg');
      expect(img0).toHaveAttribute('alt', 'iPhone 15');

      const link0 = c0.getByTestId('product-view-link');
      expect(link0).toHaveAttribute('href', '/products/1');
    }

    {
      const c1 = within(cards[1]);
      expect(c1.getByTestId('product-title')).toHaveTextContent('Pixel 9');
      expect(c1.getByTestId('product-category')).toHaveTextContent(/smartphones/i);
      expect(c1.getByTestId('product-price')).toHaveTextContent('₹799.00');

      const img1 = c1.getByTestId('product-image');
      expect(img1).toHaveAttribute('src', 'https://example.com/pixel.jpg');
      expect(img1).toHaveAttribute('alt', 'Pixel 9');

      const link1 = c1.getByTestId('product-view-link');
      expect(link1).toHaveAttribute('href', '/products/2');
    }

    expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
    expect(screen.queryByTestId('error')).not.toBeInTheDocument();
  });

  test('renders "No products found." when products is empty', async () => {
    mockFetchOk({ products: [] });

    const ui = await ProductsPage();
    render(ui);

    const empty = screen.getByTestId('empty');
    expect(empty).toHaveTextContent('No products found.');

    expect(screen.queryByTestId('products-grid')).not.toBeInTheDocument();
    expect(screen.queryByTestId('product-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('error')).not.toBeInTheDocument();
  });

  test('handles non-OK response with status and shows error block', async () => {
    mockFetchNotOk(503);

    const ui = await ProductsPage();
    render(ui);

    const error = screen.getByTestId('error');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent(/Failed to load products/i);
    expect(error).toHaveTextContent(/Status:\s*503/i);

    expect(screen.queryByTestId('products-grid')).not.toBeInTheDocument();
    expect(screen.queryByTestId('product-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
  });

  test('handles fetch rejection (network error) and shows message', async () => {
    mockFetchReject(new Error('network down'));

    const ui = await ProductsPage();
    render(ui);

    const error = screen.getByTestId('error');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent(/Failed to load products/i);
    expect(error).toHaveTextContent(/network down/i);

    expect(screen.queryByTestId('products-grid')).not.toBeInTheDocument();
    expect(screen.queryByTestId('product-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('empty')).not.toBeInTheDocument();
  });
});
