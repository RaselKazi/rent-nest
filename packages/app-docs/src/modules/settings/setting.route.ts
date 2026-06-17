import { Router } from "express";
import { getSettingController } from "./setting.controller.js";

const router = Router();

router.get("/:id", getSettingController);

export default router;
