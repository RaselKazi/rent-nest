import type { Request, Response, NextFunction } from "express";
import { employeeService } from "./employee.service.js";

export const getEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await employeeService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Employee retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
