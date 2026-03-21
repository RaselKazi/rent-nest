import type { Request, Response, NextFunction } from "express";

export const accountMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
