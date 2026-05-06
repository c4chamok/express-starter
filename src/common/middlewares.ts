import { Request, Response, NextFunction } from "express";

import z, { ZodObject } from "zod";
import logger from "../utils/logger";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};

export const validate =
  (schema: ZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      logger.error(z.prettifyError(result.error));
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: z.treeifyError(result.error) // 🔥 detailed error info,
      });
    }

    req.body = result.data; // 🔥 sanitized data
    next();
  };
