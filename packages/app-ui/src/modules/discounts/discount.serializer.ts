export const serializeDiscount = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
