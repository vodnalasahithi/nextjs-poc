import "./globals.css";

import Link from "next/link";

export const metadata = {
  title: "Ecommerce Site",
  description: "Products e-site POC"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <nav className="nav">
            <Link href="/">Home</Link>
            <Link href="/products">Products (SSR)</Link>
            <Link href="/client-products">Products (CSR)</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/survey">Take Survey</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
