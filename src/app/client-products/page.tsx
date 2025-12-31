
"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/src/components/ProductCard";
import type { Product } from "@/src/types/products";

export default function ClientProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    })();
  }, []);

  return (
    <>
      {loading ? <p>Loading…</p> : (
        <div className="grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}
