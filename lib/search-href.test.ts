import { expect, test } from "vitest";
import { buildSearchHref, getReturnHref, parseCategory, parsePriceOrder } from "@/lib/search-href";

test("crea direcciones solo con los filtros activos", () => {
  expect(buildSearchHref("/", {})).toBe("/");
  expect(buildSearchHref("/catalog", { query: "  ", category: null, order: "ascending" })).toBe("/catalog");
  expect(buildSearchHref("/catalog", { query: " loft ", category: "Apartment", order: "descending" })).toBe("/catalog?query=loft&category=Apartment&order=descending");
});

test("ignora categorías y órdenes desconocidos", () => {
  expect(parseCategory("Beach")).toBe("Beach");
  expect(parseCategory("Castle")).toBeNull();
  expect(parsePriceOrder("descending")).toBe("descending");
  expect(parsePriceOrder("random")).toBe("ascending");
});

test.each(["/", "/?query=loft", "/catalog", "/catalog?query=loft&category=Apartment&order=descending"])("permite volver a %s", (href) => {
  expect(getReturnHref(href)).toBe(href);
});

test.each([undefined, ["/", "/catalog"], "http://", "//", "https://example.com", "//example.com/catalog", "javascript:alert(1)", "/rooms/city-loft", "/catalog?next=other"])("sustituye %s por el catálogo", (value) => {
  expect(getReturnHref(value)).toBe("/catalog");
});
