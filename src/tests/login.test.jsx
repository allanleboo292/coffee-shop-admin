import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "../App";

test("admin page requires login", async () => {
  localStorage.clear();
  vi.stubGlobal("fetch", async () => ({ ok: true, json: async () => [] }));
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={["/admin"]}><App /></MemoryRouter>);

  await user.type(screen.getByLabelText("Username"), "admin");
  await user.type(screen.getByLabelText("Password"), "coffee123");
  await user.click(screen.getByRole("button", { name: "Log in" }));

  expect(screen.getByLabelText("Coffee Name")).toBeInTheDocument();
});