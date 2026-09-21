export const serializeWishlist = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
