import type { Request, Response, NextFunction } from "express";

export const stockCountMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
