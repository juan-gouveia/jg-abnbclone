import { CircleCheck } from "lucide-react";

interface ReservationConfirmationProps {
  dates: string;
  guests: number;
  nights: number;
  total: number;
  onEdit: () => void;
}

export const ReservationConfirmation = ({ dates, guests, nights, total, onEdit }: ReservationConfirmationProps) => {
  return (
    <div role="status" className="text-center">
      <CircleCheck className="mx-auto size-10 text-rose-500" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-semibold">Demo reservation complete</h2>
      <p className="mt-2 text-sm text-zinc-600">{dates} · {guests} {guests === 1 ? "guest" : "guests"}</p>
      <p className="mt-1 font-semibold">${total} total for {nights} {nights === 1 ? "night" : "nights"}</p>
      <p className="mt-3 text-sm text-zinc-600">This is a practice project: nothing was booked or charged.</p>
      <button type="button" autoFocus onClick={onEdit} className="mt-4 h-12 w-full rounded-lg border border-zinc-300 font-semibold transition hover:border-zinc-900">Change details</button>
    </div>
  );
};
