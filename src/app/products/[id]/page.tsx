
import { notFound } from 'next/navigation';
import type { Product } from '@/types/products';

// Helper: returns the first non-empty string
function firstNonEmpty(...candidates: Array<string | undefined | null>) {
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim() !== '') return c;
  }
  return undefined;
}

type AwaitedParams = Promise<{ id: string }> | { id: string };

export default async function ProductDetail({
  params,
}: {
  params: AwaitedParams;
}) {
  const awaited = await params;             // supports both Promise and plain object in tests
  const { id } = awaited;

  if (!id || isNaN(Number(id))) {
    notFound();                             // Next throws; we'll mock that behavior in tests
  }

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <div data-testid="error">
        <h2>Failed to load product</h2>
        <p>Status: {res.status}</p>
      </div>
    );
  }

  const product: Product = await res.json();

  // Ensure src is never empty string
  const img =
    firstNonEmpty(product.thumbnail, product.images?.[0]) ??
    'https://via.placeholder.com/500x320?text=Product';

  return (
    <article className="detail">
      <img src={img} alt={product.title} />
      <h2>{product.title}</h2>

      {product.category && <p className="muted">{product.category}</p>}

      <p>{product.description}</p>
      <p className="price">₹{Number(product.price).toFixed(2)}</p>

      {product.stock !== undefined && <p>Stock: {product.stock}</p>}
      <p>Brand: {product.brand}</p>
      {product.sku && <p>SKU: {product.sku}</p>}
    </article>
  );
}
