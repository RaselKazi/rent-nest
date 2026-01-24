import { Router } from "express";
import { getCustomerController } from "./customer.controller.js";

const router = Router();

router.get("/:id", getCustomerController);

export default router;
