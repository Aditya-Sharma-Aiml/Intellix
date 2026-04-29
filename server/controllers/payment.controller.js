import Payment from "../models/payment.model.js";
import User from "../models/user.model.js";
import razorpay from "../services/razorpay.service.js";
import crypto from "crypto";
import { AppError, asyncHandler } from "../utils/errorHandler.js";
import { validatePlan, getPlanDetails } from "../utils/creditPlans.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { planId } = req.body;

  // Validate plan
  const plan = validatePlan(planId);
  if (!plan) {
    throw new AppError("Invalid credit plan selected", 400);
  }

  const { credits, amount } = plan;

  const options = {
    amount: amount * 100, // convert to paise
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
    notes: {
      planId,
      userId: req.userId,
    },
  };

  const order = await razorpay.orders.create(options);

  await Payment.create({
    userId: req.userId,
    planId,
    amount,
    credits,
    razorpayOrderId: order.id,
    status: "created",
  });

  return res.json(order);
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  // Validate signature
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    throw new AppError(
      "Invalid payment signature. Payment verification failed",
      400,
    );
  }

  // Find payment and verify user owns it
  const payment = await Payment.findOne({
    razorpayOrderId: razorpay_order_id,
    userId: req.userId, // CRITICAL: Verify user owns this payment
  });

  if (!payment) {
    throw new AppError("Payment record not found", 404);
  }

  // Check if already processed
  if (payment.status === "paid") {
    return res.json({
      success: true,
      message: "Payment already processed",
    });
  }

  // Update payment record
  payment.status = "paid";
  payment.razorpayPaymentId = razorpay_payment_id;
  await payment.save();

  // Add credits to user
  const updatedUser = await User.findByIdAndUpdate(
    payment.userId,
    {
      $inc: { credits: payment.credits },
    },
    { new: true },
  );

  res.json({
    success: true,
    message: "Payment verified and credits added",
    user: updatedUser,
  });
});
