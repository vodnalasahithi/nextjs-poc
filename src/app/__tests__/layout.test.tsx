
// src/app/__tests__/layout.test.tsx
import React from "react";
import { render, screen, cleanup } from "@testing-library/react";
import RootLayout from "../layout";

const renderLayout = (childText = "Page Content") => {
  cleanup();

  document.body.innerHTML = ""; 
  return render(
    <RootLayout>
      <div data-testid="page-child">{childText}</div>
    </RootLayout>,
    {
      container: document.documentElement,
      baseElement: document.documentElement,
    }
  );
};

describe("RootLayout (App Router)", () => {
//   test("renders html and body with test IDs", () => {
//     renderLayout();

//     expect(screen.getByTestId("root-body")).toBeInTheDocument();
//   });

  test("renders header and nav", () => {
    renderLayout();

    expect(screen.getByTestId("root-header")).toBeInTheDocument();
    expect(screen.getByTestId("root-nav")).toBeInTheDocument();
  });

  test("renders main container and children", () => {
    renderLayout("Hello from child");

    const main = screen.getByTestId("root-main");
    expect(main).toBeInTheDocument();

    const child = screen.getByTestId("page-child");
    expect(child).toBeInTheDocument();
    expect(child).toHaveTextContent("Hello from child");
  });

  test("renders Home link with correct href", () => {
    renderLayout();

    const homeLink = screen.getByTestId("link-home");
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveTextContent("Home");
    expect(homeLink).toHaveAttribute("href", "/");
  });

  test("renders Products (SSR) link with correct href", () => {
    renderLayout();

    const ssrLink = screen.getByTestId("link-products-ssr");
    expect(ssrLink).toBeInTheDocument();
    expect(ssrLink).toHaveTextContent("Products (SSR)");
    expect(ssrLink).toHaveAttribute("href", "/products");
  });

  test("renders Products (CSR) link with correct href", () => {
    renderLayout();

    const csrLink = screen.getByTestId("link-products-csr");
    expect(csrLink).toBeInTheDocument();
    expect(csrLink).toHaveTextContent("Products (CSR)");
    expect(csrLink).toHaveAttribute("href", "/client-products");
  });
});
