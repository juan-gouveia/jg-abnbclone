// Rounding absorbs the 23- and 25-hour days of daylight saving changes.
export const countNights = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 86_400_000);
