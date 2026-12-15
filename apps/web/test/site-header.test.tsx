import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { SiteHeader } from "../components/SiteHeader";

test("mobile menu opens and closes with links and Escape", async () => {
  render(<SiteHeader />);
  const openButton = screen.getByRole("button", { name: "Open menu" });
  const nav = screen.getByRole("navigation", { name: "Main navigation" });
  expect(openButton.getAttribute("aria-controls")).toBe(nav.id);
  expect(openButton.getAttribute("aria-expanded")).toBe("false");
  expect(nav.getAttribute("data-open")).toBe("false");

  await userEvent.click(openButton);
  const closeButton = screen.getByRole("button", { name: "Close menu" });
  expect(closeButton.getAttribute("aria-expanded")).toBe("true");
  expect(nav.getAttribute("data-open")).toBe("true");

  await userEvent.click(within(nav).getByRole("link", { name: "Product" }));
  expect(nav.getAttribute("data-open")).toBe("false");

  await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
  fireEvent.keyDown(document, { key: "Escape" });
  expect(nav.getAttribute("data-open")).toBe("false");
  expect(screen.getByRole("button", { name: "Open menu" })).toBe(
    document.activeElement,
  );
});
