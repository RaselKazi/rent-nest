export const discountTransaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
