import { couponService } from "./coupon.service.js";

export const couponFacade = {
  findAll: couponService.getAll,
  findById: couponService.getById,
};
