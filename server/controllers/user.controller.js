import User from "../models/user.model.js";
import { AppError, asyncHandler } from "../utils/errorHandler.js";

export const getCurrentUser = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});
