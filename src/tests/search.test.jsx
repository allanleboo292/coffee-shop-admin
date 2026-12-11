import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { ProductsProvider } from "../ProductsContext";
import Shop from "../pages/Shop";

test("search narrows the list", async () => {
  vi.stubGlobal("fetch", async () => ({
    ok: true,
    json: async () => [
      { id: "1", name: "House Blend", origin: "Vietnam", price: 12 },
      { id: "2", name: "Nyeri AA", origin: "Kenya", price: 15 },
    ],
  }));
  const user = userEvent.setup();
  render(<MemoryRouter><ProductsProvider><Shop /></ProductsProvider></MemoryRouter>);
  await screen.findByText("House Blend");

  await user.type(screen.getByRole("searchbox"), "nyeri");

  expect(screen.queryByText("House Blend")).not.toBeInTheDocument();
  expect(screen.getByText("Nyeri AA")).toBeInTheDocument();
});