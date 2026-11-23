import type { Request, Response, NextFunction } from "express";

export const reviewMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
