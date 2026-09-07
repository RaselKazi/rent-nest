export const inventoryPublisher = {
  async publish(event: string, payload: unknown): Promise<void> {
    // Publish domain event.
    void event;
    void payload;
  },
};
