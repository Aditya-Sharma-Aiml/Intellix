import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
  createOrder,
  verifyPayment,
} from "../controllers/payment.controller.js";
import {
  validate,
  createOrderSchema,
  verifyPaymentSchema,
} from "../middlewares/validation.js";

const paymentRouter = express.Router();

paymentRouter.post("/order", isAuth, validate(createOrderSchema), createOrder);
paymentRouter.post(
  "/verify",
  isAuth,
  validate(verifyPaymentSchema),
  verifyPayment,
);

export default paymentRouter;
