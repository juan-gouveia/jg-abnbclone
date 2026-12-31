import { expect, test } from "vitest";
import { countNights } from "@/lib/count-nights";

test("cuenta las noches entre dos fechas", () => {
  expect(countNights(new Date(2027, 0, 11), new Date(2027, 0, 15))).toBe(4);
});

test("no suma ni resta noches cuando cambia la hora", () => {
  const beforeAutumnChange = new Date(2027, 9, 29);
  const afterAutumnChange = new Date(2027, 10, 1);

  // Sin esta diferencia, la prueba pasaría aunque el cálculo fallara.
  expect(beforeAutumnChange.getTimezoneOffset()).not.toBe(afterAutumnChange.getTimezoneOffset());
  expect(countNights(beforeAutumnChange, afterAutumnChange)).toBe(3);
  expect(countNights(new Date(2027, 2, 27), new Date(2027, 2, 29))).toBe(2);
});
