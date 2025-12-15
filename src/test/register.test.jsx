import { test, describe, expect } from "vitest";
import Register from "../auth/Register/Register";
import { render, screen, fireEvent } from "@testing-library/react";
test("test that input collected fro user is store", () => {
  render(<Register />);
  const input = screen.getByLabelText(/firstName/i);
  fireEvent.change(input, { target: { value: "Nene" } });
  expect(input).toBe("Nene");
});
