"use client";

import { Minus, Plus } from "lucide-react";
import { DayPicker, type DateRange } from "react-day-picker";
import { useState } from "react";
import { ReservationConfirmation } from "@/components/reservation-confirmation";

interface ReservationCardProps {
  price: number;
}

const formatDate = (date: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);

// Rounding absorbs the 23- and 25-hour days of daylight saving changes.
const countNights = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 86_400_000);

const rangeEdge = "bg-rose-50 [&>button]:bg-rose-500! [&>button]:text-white";

const calendarClassNames = {
  months: "relative",
  month: "space-y-3",
  month_caption: "flex h-8 items-center justify-center",
  caption_label: "font-semibold",
  nav: "absolute inset-x-0 top-0 flex items-center justify-between",
  button_previous: "grid size-8 place-items-center rounded-full hover:bg-zinc-100",
  button_next: "grid size-8 place-items-center rounded-full hover:bg-zinc-100",
  chevron: "size-4 fill-zinc-700",
  month_grid: "w-full border-collapse",
  weekdays: "text-zinc-500",
  weekday: "p-1 text-center text-xs font-medium",
  day: "p-1 text-center",
  day_button: "mx-auto grid size-8 place-items-center rounded-full enabled:hover:bg-zinc-100",
  disabled: "text-zinc-300",
  range_start: `${rangeEdge} rounded-l-full`,
  range_end: `${rangeEdge} rounded-r-full`,
  range_middle: "bg-rose-50",
};

export const ReservationCard = ({ price }: ReservationCardProps) => {
  const [guests, setGuests] = useState(1);
  const [dates, setDates] = useState<DateRange>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [needsDates, setNeedsDates] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const hasStay = Boolean(dates?.from && dates.to);
  const nights = dates?.from && dates.to ? countNights(dates.from, dates.to) : 1;
  const datesLabel = dates?.from ? `${formatDate(dates.from)}${dates.to ? ` - ${formatDate(dates.to)}` : ""}` : "Select dates";

  const handleReserve = () => {
    setNeedsDates(!hasStay);
    setIsCalendarOpen(!hasStay);
    setIsConfirmed(hasStay);
  };

  return (
    <aside className="border-t border-zinc-200 bg-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:rounded-lg md:border md:shadow-lg">
      {isConfirmed ? <ReservationConfirmation dates={datesLabel} guests={guests} nights={nights} total={price * nights} onEdit={() => setIsConfirmed(false)} /> : <>
      <div className="flex items-baseline justify-between"><p><span className="text-lg font-semibold">${price}</span> night</p><p className="text-sm text-zinc-600">{guests} {guests === 1 ? "guest" : "guests"}</p></div>
      <div className="mt-4 flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2"><span className="text-sm font-medium">Guests</span><div className="flex items-center gap-3"><button type="button" onClick={() => setGuests(guests - 1)} disabled={guests === 1} aria-label="Remove guest" className="grid size-7 place-items-center rounded-full border border-zinc-300 disabled:cursor-not-allowed disabled:opacity-40"><Minus className="size-4" aria-hidden="true" /></button><span className="w-3 text-center text-sm">{guests}</span><button type="button" onClick={() => setGuests(guests + 1)} disabled={guests === 4} aria-label="Add guest" className="grid size-7 place-items-center rounded-full border border-zinc-300 disabled:cursor-not-allowed disabled:opacity-40"><Plus className="size-4" aria-hidden="true" /></button></div></div>
      <details open={isCalendarOpen} onToggle={(event) => setIsCalendarOpen(event.currentTarget.open)} className="group mt-3"><summary className="cursor-pointer text-sm font-medium">{datesLabel}</summary><DayPicker mode="range" min={1} defaultMonth={dates?.from} selected={dates} onSelect={setDates} disabled={{ before: new Date() }} className="mt-3 text-sm" classNames={calendarClassNames} modifiers={{ checkIn: dates?.from && !dates.to ? dates.from : false }} modifiersClassNames={{ checkIn: `${rangeEdge} rounded-full` }} /></details>
      {needsDates && !hasStay && <p role="alert" className="mt-3 text-sm text-rose-700">Select your check-in and check-out dates.</p>}
      <button type="button" onClick={handleReserve} className="mt-4 h-12 w-full rounded-lg bg-rose-500 font-semibold text-white transition hover:bg-rose-600">Reserve</button>
      <p className="mt-3 text-center text-sm text-zinc-600">${price * nights} total for {nights} {nights === 1 ? "night" : "nights"}</p>
      </>}
    </aside>
  );
};