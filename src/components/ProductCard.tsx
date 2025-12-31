
import Link from "next/link";
import type { Product } from "@/src/types/products";

export default function ProductCard({ product }: { product: Product }) {
  const img = product.thumbnail ?? product.images?.[0] ?? "https://via.placeholder.com/300x200?text=Product";


  return (
    <div className="card">
      <img src={img} alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        {product.category && <p className="muted">{product.category}</p>}
        <p className="price">₹{product.price.toFixed(2)}</p>
        <Link href={`/products/${product.id}`} className="btn">View</Link>
      </div>
    </div>
  );
}
