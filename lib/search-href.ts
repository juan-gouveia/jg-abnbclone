import { roomCategories, type RoomCategory } from "@/types/room";

export type PriceOrder = "ascending" | "descending";

export const searchParamNames = ["query", "category", "order"];

interface SearchFilters {
  query?: string;
  category?: RoomCategory | null;
  order?: PriceOrder;
}

export const parseCategory = (value: unknown): RoomCategory | null => roomCategories.find((category) => category === value) ?? null;

export const parsePriceOrder = (value: unknown): PriceOrder => value === "descending" ? "descending" : "ascending";

export const buildSearchHref = (path: "/" | "/catalog", { query = "", category, order }: SearchFilters) => {
  const params = new URLSearchParams();
  const trimmedQuery = query.trim();

  if (trimmedQuery) params.set("query", trimmedQuery);
  if (category) params.set("category", category);
  if (order === "descending") params.set("order", order);

  return params.size ? `${path}?${params}` : path;
};
