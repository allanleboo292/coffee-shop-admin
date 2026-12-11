import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { ProductsProvider } from "../ProductsContext";
import Shop from "../pages/Shop";

test("lists products from the API", async () => {
  vi.stubGlobal("fetch", async () => ({
    ok: true,
    json: async () => [{ id: "1", name: "House Blend", origin: "Vietnam", price: 12 }],
  }));
  render(<MemoryRouter><ProductsProvider><Shop /></ProductsProvider></MemoryRouter>);
  expect(await screen.findByText("House Blend")).toBeInTheDocument();
});