export const returnLogger = {
  info(message: string): void {
    console.info("[Product Return]", message);
  },

  error(message: string): void {
    console.error("[Product Return]", message);
  },
};
