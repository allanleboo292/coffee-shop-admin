import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";

test("shows the store name", async () => {
  vi.stubGlobal("fetch", async () => ({ ok: true, json: async () => [{ name: "Coffee R Us" }] }));
  render(<Home />);
  expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
});