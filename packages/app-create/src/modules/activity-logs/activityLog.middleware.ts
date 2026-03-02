import type { Request, Response, NextFunction } from "express";

export const activityLogMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
