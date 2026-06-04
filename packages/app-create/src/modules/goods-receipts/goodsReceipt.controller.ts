import type { Request, Response, NextFunction } from "express";
import { goodsReceiptService } from "./goodsReceipt.service.js";

export const getGoodsReceiptController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await goodsReceiptService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Goods Receipt retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
