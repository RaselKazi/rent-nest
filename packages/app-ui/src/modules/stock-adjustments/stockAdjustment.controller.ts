import type { Request, Response, NextFunction } from "express";
import { stockAdjustmentService } from "./stockAdjustment.service.js";

export const getStockAdjustmentController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await stockAdjustmentService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Stock Adjustment retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
