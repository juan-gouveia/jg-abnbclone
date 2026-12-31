"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CatalogHeader } from "@/components/catalog-header";
import { CatalogMap } from "@/components/catalog-map";
import { RoomCard } from "@/components/room-card";
import { SiteLogo } from "@/components/site-logo";
import { buildSearchHref, parsePriceOrder, type PriceOrder } from "@/lib/search-href";
import type { Room, RoomCategory } from "@/types/room";

interface CatalogListingsProps {
  rooms: Room[];
  query: string;
  category: RoomCategory | null;
}

export const CatalogListings = ({ rooms, query, category }: CatalogListingsProps) => {
  const priceOrder = parsePriceOrder(useSearchParams().get("order"));
  const orderedRooms = [...rooms].sort((firstRoom, secondRoom) => priceOrder === "ascending" ? firstRoom.price - secondRoom.price : secondRoom.price - firstRoom.price);
  const sourceHref = buildSearchHref("/catalog", { query, category, order: priceOrder });

  const handlePriceOrderChange = (order: PriceOrder) => {
    window.history.replaceState(null, "", buildSearchHref("/catalog", { query, category, order }));
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-zinc-200"><div className="mx-auto max-w-7xl px-4 py-4 md:px-8"><SiteLogo /></div></header>
      <main className="mx-auto max-w-7xl px-4 py-7 md:px-8">
        <CatalogHeader resultCount={orderedRooms.length} query={query} priceOrder={priceOrder} onPriceOrderChange={handlePriceOrderChange} />
        <div className="mt-7 grid gap-7 md:grid-cols-[minmax(0,1fr)_22rem] md:items-start">
          {orderedRooms.length > 0 ? <div className="grid grid-cols-1 gap-x-5 gap-y-8 lg:grid-cols-2">{orderedRooms.map((room) => <RoomCard key={room.id} room={room} sourceHref={sourceHref} />)}</div> : <div className="py-20 text-center"><p className="text-zinc-600">No stays match your search.</p><Link href="/catalog" className="mt-4 inline-block rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700">View all stays</Link></div>}
          <aside className="md:sticky md:top-6"><CatalogMap rooms={orderedRooms} /></aside>
        </div>
      </main>
    </div>
  );
};