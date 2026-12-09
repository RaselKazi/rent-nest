import type { Request, Response, NextFunction } from "express";
import { settingService } from "./setting.service.js";

export const getSettingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await settingService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Application Setting retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
