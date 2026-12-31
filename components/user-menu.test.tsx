import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { UserMenu } from "@/components/user-menu";

beforeEach(() => {
  render(<UserMenu />);
});

afterEach(cleanup);

const getTrigger = () => screen.getByRole("button", { name: "User menu" });
const isMenuOpen = () => getTrigger().getAttribute("aria-expanded") === "true" && screen.queryByRole("link", { name: "All stays" }) !== null;

test("se abre y se cierra con el botón", () => {
  expect(screen.queryByRole("link")).toBeNull();

  fireEvent.click(getTrigger());
  expect(isMenuOpen()).toBe(true);
  expect(screen.getByRole("link", { name: "All stays" }).getAttribute("href")).toBe("/catalog");
  expect(screen.getByRole("link", { name: "View code on GitHub" }).getAttribute("href")).toBe("https://github.com/juan-gouveia/jg-abnbclone");

  fireEvent.click(getTrigger());
  expect(isMenuOpen()).toBe(false);
});

test("se cierra con Escape y devuelve el foco al botón", () => {
  fireEvent.click(getTrigger());
  const link = screen.getByRole("link", { name: "All stays" });
  link.focus();
  fireEvent.keyDown(link, { key: "Escape" });

  expect(isMenuOpen()).toBe(false);
  expect(document.activeElement).toBe(getTrigger());
});

test("se cierra al pulsar fuera, pero no al pulsar dentro", () => {
  fireEvent.click(getTrigger());
  fireEvent.pointerDown(screen.getByText("Guest"));
  expect(isMenuOpen()).toBe(true);

  fireEvent.pointerDown(document.body);
  expect(isMenuOpen()).toBe(false);
});
