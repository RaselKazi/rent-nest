import type { Request, Response, NextFunction } from "express";

export const getBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: "Booking retrieved successfully.",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
