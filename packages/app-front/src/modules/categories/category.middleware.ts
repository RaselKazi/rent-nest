import type { Request, Response, NextFunction } from "express";

export const categoryMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
