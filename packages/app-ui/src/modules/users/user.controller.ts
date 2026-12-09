import type { Request, Response, NextFunction } from "express";

export const getUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: "User retrieved successfully.",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
