import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ReservationCard } from "@/components/reservation-card";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2027, 0, 5) });
  render(<ReservationCard price={165} />);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const clickButton = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

test("pide las fechas antes de reservar", () => {
  clickButton("Reserve");

  expect(screen.getByRole("alert").textContent).toBe("Select your check-in and check-out dates.");
  expect(screen.queryByText("Demo reservation complete")).toBeNull();
});

test("muestra el resumen y conserva los datos al editarlos", () => {
  clickButton("Reserve");
  clickButton(/January 11th/);
  clickButton(/January 15th/);
  clickButton("Add guest");
  clickButton("Reserve");

  const summary = screen.getByRole("status").textContent;
  expect(summary).toContain("Jan 11 - Jan 15 · 2 guests");
  expect(summary).toContain("$660 total for 4 nights");

  clickButton("Change details");
  expect(screen.getByText("Jan 11 - Jan 15")).toBeTruthy();
  expect(screen.getByText("2 guests")).toBeTruthy();
});

test("no reserva si solo se ha elegido un día", () => {
  clickButton("Reserve");
  clickButton(/January 11th/);
  clickButton("Reserve");

  expect(screen.getByRole("alert")).toBeTruthy();
  expect(screen.queryByText("Demo reservation complete")).toBeNull();
});
