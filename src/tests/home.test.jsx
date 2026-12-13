import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { ProductsProvider } from "../ProductsContext";
import Home from "../pages/Home";
test("shows store info and a coffee", async () => {
  vi.stubGlobal("fetch", async (url) => ({
    ok: true,
    json: async () =>
      url.endsWith("store_info")
        ? [{ name: "Coffee R Us", description: "Great coffee", phone_number: "555" }]
        : [{ id: "1", name: "House Blend", origin: "Vietnam", price: 12 }],
  }));
  render(<MemoryRouter><ProductsProvider><Home /></ProductsProvider></MemoryRouter>);

  expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
  expect(await screen.findByRole("link", { name: "House Blend" })).toBeInTheDocument();
});