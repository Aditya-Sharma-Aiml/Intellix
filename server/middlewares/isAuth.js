import jwt from "jsonwebtoken";
import { AppError, asyncHandler } from "../utils/errorHandler.js";

const isAuth = asyncHandler(async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new AppError("No authentication token provided", 401);
    }

    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!verifyToken || !verifyToken.userId) {
      throw new AppError("Invalid token", 401);
    }

    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new AppError("Token has expired", 401);
    }
    if (error.name === "JsonWebTokenError") {
      throw new AppError("Invalid token format", 401);
    }
    throw new AppError(error.message || "Authentication failed", 401);
  }
});

export default isAuth;
