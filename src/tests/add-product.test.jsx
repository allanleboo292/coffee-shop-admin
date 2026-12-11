import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductForm from "../components/ProductForm";

test("validates, then submits clean values", async () => {
  const onSubmit = vi.fn();
  const user = userEvent.setup();
  render(<ProductForm submitLabel="Add coffee" onSubmit={onSubmit} />);

  await user.click(screen.getByRole("button", { name: "Add coffee" }));
  expect(screen.getByText("Origin is required")).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();

  await user.type(screen.getByLabelText("Coffee Name"), "Mocha");
  await user.type(screen.getByLabelText("Description"), "Sweet");
  await user.type(screen.getByLabelText("Origin"), "Yemen");
  await user.type(screen.getByLabelText("Price"), "9");
  await user.click(screen.getByRole("button", { name: "Add coffee" }));

  expect(onSubmit).toHaveBeenCalledWith({ name: "Mocha", description: "Sweet", origin: "Yemen", price: 9 });
});