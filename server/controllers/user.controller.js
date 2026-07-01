import User from "../models/user.model.js";
import { AppError, asyncHandler } from "../utils/errorHandler.js";
import jwt from "jsonwebtoken";

export const getCurrentUser = asyncHandler(async (req, res) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(200).json({
      success: true,
      authenticated: false,
      data: null,
    });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(200).json({
      success: true,
      authenticated: false,
      data: null,
    });
  }

  const user = await User.findById(decoded.userId);

  if (!user) {
    return res.status(200).json({
      success: true,
      authenticated: false,
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    authenticated: true,
    data: user,
  });
});
