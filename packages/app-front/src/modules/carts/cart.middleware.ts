import type { Request, Response, NextFunction } from "express";

export const cartMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
