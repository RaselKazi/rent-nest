export const serializeStockAdjustment = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
