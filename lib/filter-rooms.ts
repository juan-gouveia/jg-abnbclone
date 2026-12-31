import type { Room, RoomCategory } from "@/types/room";

export const filterRooms = (rooms: Room[], query: string, category: RoomCategory | null) => {
  const normalizedQuery = query.trim().toLowerCase();

  return rooms.filter((room) => room.title.toLowerCase().includes(normalizedQuery) && (!category || room.category === category));
};
