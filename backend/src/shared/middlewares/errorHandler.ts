import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError } from "../errors/ApiError";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      details: err.flatten()
    });
  }

  if (err instanceof ApiError) {
    return res.status(err.status).json({
      code: err.code,
      message: err.message,
      details: err.details ?? null
    });
  }

  // eslint-disable-next-line no-console
  console.error(err);

  return res.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Unexpected error"
  });
}
