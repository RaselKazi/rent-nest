import type { Request, Response, NextFunction } from "express";
import { stockCountService } from "./stockCount.service.js";

export const getStockCountController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await stockCountService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Stock Count retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
