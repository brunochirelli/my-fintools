import { render, screen } from "@testing-library/react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "./router";

describe("router", () => {
  it("renders the app shell at the root route", () => {
    render(<RouterProvider router={createMemoryRouter(routes)} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Fintools" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});
