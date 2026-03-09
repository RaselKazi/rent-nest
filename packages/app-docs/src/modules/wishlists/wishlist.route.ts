import { Router } from "express";
import { getWishlistController } from "./wishlist.controller.js";

const router = Router();

router.get("/:id", getWishlistController);

export default router;
