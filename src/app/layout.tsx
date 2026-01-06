
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Ecommerce Site",
  description: "Products e-site POC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-testid="root-html">
      <body data-testid="root-body">
        <header className="header" data-testid="root-header">
          <nav className="nav" data-testid="root-nav">
            <Link href="/" data-testid="link-home">Home</Link>
            <Link href="/products" data-testid="link-products-ssr">Products (SSR)</Link>
            <Link href="/client-products" data-testid="link-products-csr">Products (CSR)</Link>
          </nav>
        </header>
        <main className="container" data-testid="root-main">
          {children}
        </main>
      </body>
    </html>
  );
}
