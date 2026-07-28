export const taxLogger = {
  info(message: string): void {
    console.info("[Tax]", message);
  },

  error(message: string): void {
    console.error("[Tax]", message);
  },
};
