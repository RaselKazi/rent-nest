export const serializeProduct = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
