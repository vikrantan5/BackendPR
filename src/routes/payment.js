const express = require("express");
const { userAuth } = require("../middlewares/auth");

const paymentRouter = express.Router();
const razorpayInstance = require("../utils/razorpay");
const paymentModel = require("../models/payment");
const { membershipAmount } = require("../utils/constants.js");
const {
  validateWebhookSignature,
} = require("razorpay/dist/utils/razorpay-utils");
const User = require("../models/user.js");

paymentRouter.post("/payment/create", userAuth, async (req, res) => {
  console.log("HIT:", req.headers["content-type"], req.body);
  try {
    const { membershipType } = req.body;
    const { firstName, lastName, emailId } = req.user;
    const order = await razorpayInstance.orders.create({
      amount: membershipAmount[membershipType] * 100,
      currency: "INR",
      receipt: "receipt#1",
      partial_payment: false,
      notes: {
        firstName,
        lastName,
        emailId,
        membershipType,
      },
    });

    //save is db

    const savedPayment = await paymentModel.create({
      userId: req.user._id,
      orderId: order.id,
      status: order.status,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: order.notes,
    });

    res.json({ ...savedPayment.toJSON(), keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.log("RAZORPAY ERROR:", err.error || err);
    return res.status(400).json({
      message: "there is an error in razorpay payment",
      data: err.message,
    });
  }
});

paymentRouter.post("/payment/webhook", async (req, res) => {
  console.log("WEBHOOK HIT:", req.body.event);
  try {
    const webhookSignature = req.get("X-Razorpay-Signature");
    const isWebhookValid = validateWebhookSignature(
      req.rawBody,
      webhookSignature,
      process.env.RAZORPAY_WEBHOOK_SECRET
    );

    if (!isWebhookValid) {
      return res.status(400).json({ message: "Webhook signature is invalid" });
    }

    const event = req.body.event;
    const paymentDetails = req.body.payload.payment.entity;

    const payment = await paymentModel.findOne({ orderId: paymentDetails.order_id });
    if (!payment) {
      return res.status(200).json({ message: "order not found, ignored" });
    }

    payment.status = paymentDetails.status;
    await payment.save();

    if (event === "payment.captured") {
      const user = await User.findById(payment.userId);
      user.isPremium = true;
      user.membershipType = payment.notes.membershipType;
      await user.save();
    }

    return res.status(200).json({ message: "webhook received successfully" });
  } catch (err) {
    console.log("WEBHOOK ERROR:", err.message);
    return res.status(400).json({ message: "webhook error", data: err.message });
  }
});


paymentRouter.get("/premium/verify" , userAuth , async(req , res)=>{
    const user = req.user.toJSON()
    console.log(user)
    if(user.isPremium){
        return res.json({ ...user})
    }

    return res.json({ ...user})
})

module.exports = paymentRouter;
