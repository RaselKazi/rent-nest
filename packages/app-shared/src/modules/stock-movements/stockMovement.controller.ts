import type { Request, Response, NextFunction } from "express";
import { stockMovementService } from "./stockMovement.service.js";

export const getStockMovementController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await stockMovementService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Stock Movement retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
