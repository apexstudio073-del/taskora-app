import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    res.status(400).json({ message: "Invalid request data" });
    return;
  }
  if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
    res.status(409).json({ message: "An account with this email already exists" });
    return;
  }
  if (typeof error === "object" && error !== null && "status" in error && "message" in error && typeof error.status === "number" && error.status >= 400 && error.status < 500 && typeof error.message === "string") {
    res.status(error.status).json({ message: error.message });
    return;
  }
  console.error(error);
  res.status(500).json({ message: "An unexpected server error occurred" });
};
