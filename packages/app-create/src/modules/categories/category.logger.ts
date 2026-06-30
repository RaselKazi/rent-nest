export const categoryLogger = {
  info(message: string): void {
    console.info("[Category]", message);
  },

  error(message: string): void {
    console.error("[Category]", message);
  },
};
