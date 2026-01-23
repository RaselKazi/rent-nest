import type { Booking } from "./booking.interface.js";

export const createBookingFactory = (
  overrides: Partial<Booking> = {},
): Booking => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
