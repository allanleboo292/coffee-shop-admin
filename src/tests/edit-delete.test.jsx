import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "../App";
const coffee = { id: "1", name: "House Blend", description: "Rich", origin: "Vietnam", price: 12 };

beforeEach(() => {
  localStorage.setItem("isAdmin", "true");
  vi.stubGlobal("fetch", async (url, { method, body }) => ({
    ok: true,
    json: async () => (method === "PATCH" ? { ...coffee, ...JSON.parse(body) } : method === "DELETE" ? {} : [coffee]),
  }));
});
const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

test("edits the price", async () => {
  const user = userEvent.setup();
  open("/admin/edit/1");
  const price = await screen.findByLabelText("Price");
  await user.clear(price);
  await user.type(price, "20");
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(await screen.findByText("$20.00")).toBeInTheDocument();
});

test("deletes a product", async () => {
  vi.stubGlobal("confirm", () => true);
  const user = userEvent.setup();
  open("/shop/1");
  await user.click(await screen.findByRole("button", { name: "Delete" }));
  await screen.findByRole("searchbox");
  expect(screen.queryByText("House Blend")).not.toBeInTheDocument();
});