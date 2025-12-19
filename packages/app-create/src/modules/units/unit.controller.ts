import type { Request, Response, NextFunction } from "express";
import { unitService } from "./unit.service.js";

export const getUnitController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await unitService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Unit of Measurement retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
