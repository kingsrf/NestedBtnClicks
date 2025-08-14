import { render, screen, fireEvent } from "@testing-library/react";
import NestedButtons from "./NestedButtons";

// Normal cases
test("clicking outer button shows outer button message", () => {
  render(<NestedButtons />);
  fireEvent.click(screen.getByTestId("outer-btn"));
  expect(screen.getByTestId("message").textContent).toBe("Outer button clicked!");
});

test("clicking inner button shows inner button message", () => {
  render(<NestedButtons />);
  fireEvent.click(screen.getByTestId("inner-btn"));
  expect(screen.getByTestId("message").textContent).toBe("Inner button clicked!");
});

test("clicking inner button does NOT trigger outer handler", () => {
  render(<NestedButtons />);
  fireEvent.click(screen.getByTestId("inner-btn"));
  expect(screen.getByTestId("message").textContent).toBe("Inner button clicked!");
  expect(screen.getByTestId("message").textContent).not.toBe("Outer button clicked!");
});

// Edge cases
test("no clicks should show empty message initially", () => {
  render(<NestedButtons />);
  expect(screen.getByTestId("message").textContent).toBe("");
});

test("multiple inner button clicks should update message consistently", () => {
  render(<NestedButtons />);
  const innerBtn = screen.getByTestId("inner-btn");
  fireEvent.click(innerBtn);
  fireEvent.click(innerBtn);
  expect(screen.getByTestId("message").textContent).toBe("Inner button clicked!");
});

test("multiple outer button clicks should update message consistently", () => {
  render(<NestedButtons />);
  const outerBtn = screen.getByTestId("outer-btn");
  fireEvent.click(outerBtn);
  fireEvent.click(outerBtn);
  expect(screen.getByTestId("message").textContent).toBe("Outer button clicked!");
});
