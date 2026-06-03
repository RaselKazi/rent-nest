import type { Request, Response, NextFunction } from "express";

export const customerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
