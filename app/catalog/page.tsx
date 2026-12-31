import type { Metadata } from "next";
import { CatalogListings } from "@/components/catalog-listings";
import { rooms } from "@/data/rooms";
import { parseCategory } from "@/lib/search-href";

export const metadata: Metadata = {
  title: "Stays in Miami",
};

const CatalogPage = async (props: PageProps<"/catalog">) => {
  const { category, query } = await props.searchParams;
  const normalizedQuery = typeof query === "string" ? query.trim() : "";
  const normalizedCategory = parseCategory(category);
  const matchingRooms = rooms.filter((room) => {
    const matchesQuery = room.title.toLowerCase().includes(normalizedQuery.toLowerCase());
    return matchesQuery && (!normalizedCategory || room.category === normalizedCategory);
  });

  return <CatalogListings rooms={matchingRooms} query={normalizedQuery} category={normalizedCategory} />;
};

export default CatalogPage;