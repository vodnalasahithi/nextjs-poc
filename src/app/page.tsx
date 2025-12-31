
import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1>Ecommerce Site</h1>
      <ul>
        <li><strong>SSR:</strong> <Link className="home-item" href="/products">Products</Link></li>
        <li><strong>CSR:</strong> <Link className="home-item" href="/client-products">client-products</Link></li>
      </ul>
    </section>
  );
}
