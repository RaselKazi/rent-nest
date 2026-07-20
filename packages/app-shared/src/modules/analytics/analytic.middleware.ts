import type { Request, Response, NextFunction } from "express";

export const analyticMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
