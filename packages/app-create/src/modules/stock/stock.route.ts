import { Router } from "express";
import { getStockController } from "./stock.controller.js";

const router = Router();

router.get("/:id", getStockController);

export default router;
