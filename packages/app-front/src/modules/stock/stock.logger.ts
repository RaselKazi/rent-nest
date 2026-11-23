export const stockLogger = {
  info(message: string): void {
    console.info("[Stock]", message);
  },

  error(message: string): void {
    console.error("[Stock]", message);
  },
};
