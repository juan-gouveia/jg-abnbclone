import { expect, test } from "vitest";
import { rooms } from "@/data/rooms";
import { filterRooms } from "@/lib/filter-rooms";

const getIds = (...filters: [string, Parameters<typeof filterRooms>[2]]) => filterRooms(rooms, ...filters).map((room) => room.id);

test("sin filtros devuelve todos los alojamientos", () => {
  expect(getIds("", null)).toHaveLength(rooms.length);
});

test("busca por título sin distinguir mayúsculas ni espacios sobrantes", () => {
  expect(getIds("  LOFT ", null)).toEqual(["city-loft"]);
});

test("combina la búsqueda con la categoría", () => {
  expect(getIds("loft", "Apartment")).toEqual(["city-loft"]);
  expect(getIds("loft", "Beach")).toEqual([]);
});
