export const serializeReview = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
