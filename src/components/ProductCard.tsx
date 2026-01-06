
import Link from "next/link";
import type { Product } from "@/types/products";

function firstNonEmpty(...candidates: Array<string | undefined | null>) {
  for (const c of candidates) {
    if (typeof c === "string" && c.trim() !== "") {
      return c;
    }
  }
  return undefined;
}

export default function ProductCard({ product }: { product: Product }) {
  const img =
    firstNonEmpty(product.thumbnail, product.images?.[0]) ??
    "https://via.placeholder.com/300x200?text=Product";

  return (
    <div className="card" data-testid="product-card">
      <img
        src={img}
        alt={product.title}
        data-testid="product-image"
      />
      <div className="card-body">
        <h3 data-testid="product-title">{product.title}</h3>
        {product.category && (
          <p className="muted" data-testid="product-category">
            {product.category}
          </p>
        )}
        <p className="price" data-testid="product-price">
          ₹{Number(product.price).toFixed(2)}
        </p>
        <Link
          href={`/products/${product.id}`}
          className="btn"
          data-testid="product-view-link"
        >
          View
        </Link>
      </div>
    </div>
  );
}
