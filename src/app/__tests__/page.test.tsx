
// __tests__/Home.test.tsx
import { render, screen } from "@testing-library/react";

import Home from "../page" 

describe("Home component", () => {
  test("renders the section and title with correct test IDs", () => {
    render(<Home />);

    const section = screen.getByTestId("home-section");
    expect(section).toBeInTheDocument();

    const title = screen.getByTestId("home-title");
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent("Ecommerce Site");
  });

  test("renders the list and items", () => {
    render(<Home />);

    const list = screen.getByTestId("home-list");
    expect(list).toBeInTheDocument();

    const ssrItem = screen.getByTestId("home-item-ssr");
    const csrItem = screen.getByTestId("home-item-csr");
    expect(ssrItem).toBeInTheDocument();
    expect(csrItem).toBeInTheDocument();

    expect(screen.getByTestId("home-label-ssr")).toHaveTextContent("SSR:");
    expect(screen.getByTestId("home-label-csr")).toHaveTextContent("CSR:");
  });

  test("renders SSR link pointing to /products", () => {
    render(<Home />);
    const ssrLink = screen.getByTestId("home-link-products");
    expect(ssrLink).toBeInTheDocument();
    expect(ssrLink).toHaveTextContent("Products");
    expect(ssrLink).toHaveAttribute("href", "/products");
  });

  test("renders CSR link pointing to /client-products", () => {
    render(<Home />);
    const csrLink = screen.getByTestId("home-link-client-products");
    expect(csrLink).toBeInTheDocument();
    expect(csrLink).toHaveTextContent("client-products");
    expect(csrLink).toHaveAttribute("href", "/client-products");
  });
});