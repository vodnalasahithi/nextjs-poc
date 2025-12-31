
import ProductCard from "@/src/components/ProductCard";
import type { Product } from "@/src/types/products";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  try {
    const res = await fetch("https://dummyjson.com/products", { cache: "no-store" });

 

    if (!res.ok) {
      return (
        <div>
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
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p>No products found.</p>
        )}
      </>
    );
  } catch (err: any) {
    return (
      <div>
        <h2>Failed to load products</h2>
        <p>{String(err?.message ?? err)}</p>
      </div>
    );
  }
}
