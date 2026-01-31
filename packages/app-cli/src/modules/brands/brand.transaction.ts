export const brandTransaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
