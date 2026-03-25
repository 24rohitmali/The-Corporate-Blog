// Central error handler
import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err);

  // ✅ Default values
  const statusCode = err.status || err.statusCode || 500;

  // ✅ Classify error type
  let errorType = "UNKNOWN_ERROR";

  if (statusCode >= 500) errorType = "SERVER_ERROR";
  else if (statusCode === 401 || statusCode === 403) errorType = "AUTH_ERROR";
  else if (statusCode === 400 || err.name === "ZodError") errorType = "VALIDATION_ERROR";
  else if (statusCode >= 400) errorType = "CLIENT_ERROR";

  // ✅ Extract safe message
  const message =
    statusCode >= 500
      ? "Internal Server Error"
      : err.message || "Something went wrong";

  // ✅ Optional: validation errors (Zod support)
  let details = undefined;
  if (err.name === "ZodError") {
    details = err.errors;
  }

  // ✅ Structured log (production ready)
  console.error(JSON.stringify({
    requestId: (req as any).requestId || null,
    method: req.method,
    url: req.originalUrl,
    statusCode,
    errorType,
    message: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    timestamp: new Date().toISOString(),
  }));

  // ✅ Response
  res.status(statusCode).json({
    error: {
      type: errorType,
      message,
      ...(details && { details }),
    },
  });
}