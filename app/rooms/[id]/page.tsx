import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomDetail } from "@/components/room-detail";
import { rooms } from "@/data/rooms";
import { searchParamNames } from "@/lib/search-href";

interface RoomPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
}

const getReturnHref = (value: string | string[] | undefined) => {
  if (typeof value !== "string" || !URL.canParse(value, "https://staybnb.local")) return "/catalog";

  const url = new URL(value, "https://staybnb.local");
  const allowedPath = url.pathname === "/" || url.pathname === "/catalog";
  const allowedParams = [...url.searchParams.keys()].every((key) => searchParamNames.includes(key));

  return url.origin === "https://staybnb.local" && allowedPath && allowedParams ? `${url.pathname}${url.search}` : "/catalog";
};

export const generateMetadata = async ({ params }: RoomPageProps): Promise<Metadata> => {
  const { id } = await params;
  const room = rooms.find((item) => item.id === id);

  if (!room) return { title: "Page not found" };

  const description = `${room.location}. $${room.price} per night, rated ${room.rating} out of 5 by ${room.reviewCount} guests.`;

  return {
    title: room.title,
    description,
    openGraph: { title: room.title, description, images: [{ url: room.imageUrl, alt: room.imageAlt }] },
  };
};

const RoomPage = async ({ params, searchParams }: RoomPageProps) => {
  const { id } = await params;
  const { from } = await searchParams;

  if (!rooms.some((room) => room.id === id)) notFound();

  return <RoomDetail roomId={id} returnHref={getReturnHref(from)} />;
};

export default RoomPage;