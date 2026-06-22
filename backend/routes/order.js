import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import razorpayInstance from "../middleware/razorpay.js";
import Order from "../models/Order.js";

const router = express.Router();

router.post("/create-order", protect, async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
    };

    const razorOrder = await razorpayInstance.orders.create(options);

    const order = await Order.create({
      user: req.user._id,
      amount,
      currency: "INR",
      orderId: razorOrder.id,
    });

    return res.status(200).json({
      orderId: razorOrder.id,
      amount: razorOrder.amount,
      currency: razorOrder.currency,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.post("/verify-order", protect, async (req, res) => {
  try {
    const { orderId, paymentId, amount, cartItems } = req.body;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({ message: "Order Not Found" });
    }

    order.status = "Paid";
    order.paymentId = paymentId;
    order.amount = amount;
    order.items = cartItems;

    await order.save();

    return res.status(200).json({ message: "Payment Verified" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
