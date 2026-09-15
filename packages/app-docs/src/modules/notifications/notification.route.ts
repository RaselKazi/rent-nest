import { Router } from "express";
import { getNotificationController } from "./notification.controller.js";

const router = Router();

router.get("/:id", getNotificationController);

export default router;
