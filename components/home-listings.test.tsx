import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { HomeListings } from "@/components/home-listings";
import { rooms } from "@/data/rooms";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const renderAt = (href: string) => {
  vi.useFakeTimers();
  window.history.replaceState(null, "", href);
  render(<HomeListings rooms={rooms} />);
  act(() => vi.advanceTimersByTime(2000));
};

const getTitles = () => screen.queryAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test("recupera los filtros de la URL", () => {
  renderAt("/?query=loft&category=Apartment");

  expect(getTitles()).toEqual(["Sunlit city loft"]);
  expect(screen.getByRole("button", { name: "Apartment" }).getAttribute("aria-pressed")).toBe("true");
});

test("guarda los filtros en la URL y en el enlace de cada alojamiento", () => {
  renderAt("/");
  expect(getTitles()).toHaveLength(rooms.length);

  fireEvent.click(screen.getByRole("button", { name: "Apartment" }));
  fireEvent.change(screen.getAllByRole("textbox", { name: "Search stays" })[0], { target: { value: "loft" } });

  expect(window.location.search).toBe("?query=loft&category=Apartment");
  expect(screen.getByRole("link", { name: /Sunlit city loft/ }).getAttribute("href")).toBe(`/rooms/city-loft?from=${encodeURIComponent("/?query=loft&category=Apartment")}`);
});
