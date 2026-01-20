import { Router } from "express";
import { getPermissionController } from "./permission.controller.js";

const router = Router();

router.get("/:id", getPermissionController);

export default router;
