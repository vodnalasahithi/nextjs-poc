
// app/page.tsx or pages/index.tsx
import Link from "next/link";

export default function Home() {
  return (
    <section data-testid="home-section">
      <h1 data-testid="home-title">Ecommerce Site</h1>
      <ul data-testid="home-list">
        <li data-testid="home-item-ssr">
          <strong data-testid="home-label-ssr">SSR:</strong>{" "}
          <Link className="home-item" href="/products" data-testid="home-link-products">
            Products
          </Link>
        </li>
        <li data-testid="home-item-csr">
          <strong data-testid="home-label-csr">CSR:</strong>{" "}
          <Link className="home-item" href="/client-products" data-testid="home-link-client-products">
            client-products
          </Link>
        </li>
      </ul>
    </section>
  );
}
