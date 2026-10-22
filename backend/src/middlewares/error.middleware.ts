import type {
  ErrorRequestHandler,
  Request,
  Response,
  NextFunction,
} from "express";
import { ApiError } from "../utils/ApiError.js";

const errorHandler: ErrorRequestHandler = (
  err,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (!(err instanceof ApiError)) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: `internal server error`,
      data: null,
      errors: [],
    });
  }
  return res.status(err.statusCode).json({
    success: err.success,
    message: err.message,
    errors: err.errors,
    data: err.data,
  });
};

export { errorHandler };
