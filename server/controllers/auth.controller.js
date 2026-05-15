import genToken from "../config/token.js";
import User from "../models/user.model.js";
import { AppError, asyncHandler } from "../utils/errorHandler.js";
import validator from "validator";

export const googleAuth = asyncHandler(async (req, res) => {
  const { name, email } = req.body;

  console.log("🔐 Google Auth Request Received");
  console.log("📧 Email:", email);
  console.log("👤 Name:", name);
  console.log("🌐 Origin:", req.headers.origin);
  console.log("🔗 Referer:", req.headers.referer);

  // Validate email
  if (!email || !validator.isEmail(email)) {
    throw new AppError("Valid email is required", 400);
  }

  // Validate name
  if (!name || !validator.isLength(name, { min: 1, max: 100 })) {
    throw new AppError("Valid name is required", 400);
  }

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name: validator.escape(name),
      email: email.toLowerCase(),
    });
    console.log("✅ New User Created:", user._id);
  } else {
    console.log("✅ Existing User Found:", user._id);
  }

  let token = await genToken(user._id);
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  });

  console.log("✅ Token Set Successfully");

  return res.status(200).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      credits: user.credits,
    },
  });
});

export const logOut = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});
