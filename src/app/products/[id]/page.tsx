
import { notFound } from "next/navigation";
import type { Product } from "@/src/types/products";



type AwaitedParams = Promise<{ id: string }>;

export default async function ProductDetail({
  params,
}: {
  params: AwaitedParams; 
}) {
  
  const { id } = await params;

 
  if (!id || isNaN(Number(id))) {
    notFound();
  }

 
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

 
  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    return (
      <div>
        <h2>Failed to load product</h2>
        <p>Status: {res.status}</p>
      </div>
    );
  }

  const product: Product = await res.json();

  const img =
    product.images?.[0] ??
    product.thumbnail ??
    "https://via.placeholder.com/500x320?text=Product";

  return (
    <article className="detail">
      <img src={img} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        {product.category && <p className="muted">{product.category}</p>}
        {product.description && <p>{product.description}</p>}
        <p className="price">₹{Number(product.price).toFixed(2)}</p>
        {product.stock !== undefined && <p>Stock: {product.stock}</p>}
        {product.brand && <p>Brand: {product.brand}</p>}
        {product.sku && <p>SKU: {product.sku}</p>}
      </div>
    </article>
  );
}
