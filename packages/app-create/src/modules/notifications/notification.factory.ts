import type { Notification } from "./notification.interface.js";

export const createNotificationFactory = (
  overrides: Partial<Notification> = {},
): Notification => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
