import { Router } from "express";
import { getGoodsReceiptController } from "./goodsReceipt.controller.js";

const router = Router();

router.get("/:id", getGoodsReceiptController);

export default router;
