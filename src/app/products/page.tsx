
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/products";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  try {
    const res = await fetch("https://dummyjson.com/products", { cache: "no-store" });

    if (!res.ok) {
      return (
        <div data-testid="error">
          <h2>Failed to load products</h2>
          <p>Status: {res.status}</p>
        </div>
      );
    }

    const data: { products: Product[] } = await res.json();
    const products = Array.isArray(data?.products) ? data.products : [];

    return (
      <>
        {products.length > 0 ? (
          <div className="grid" data-testid="products-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p data-testid="empty">No products found.</p>
        )}
      </>
    );
  } catch (err: any) {
    return (
      <div data-testid="error">
        <h2>Failed to load products</h2>
        <p>{String(err?.message ?? err)}</p>
      </div>
    );
  }
}
