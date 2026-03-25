import { v4 as uuidv4 } from "uuid";
import { logger } from "../utils/logger";

export const requestLogger = (req, res, next) => {
  const requestId = uuidv4();
  req.requestId = requestId;

  const start = Date.now();

  res.on("finish", () => {
    logger({
      requestId,
      method: req.method,
      route: req.originalUrl,
      status: res.statusCode,
      duration: Date.now() - start,
    });
  });

  next();
};