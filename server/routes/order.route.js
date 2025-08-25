import express, { Router } from "express";
import {
  allOrders,
  placeOrder,
  placeOrderStrip,
  updateStatus,
  userOrders,
  verifyStripe,
} from "../controllers/order.controller.js";
import adminAuth from "../middleware/adminAuth.js";
import authUser from "../middleware/auth.js";

const orderRouter = Router();

//-------------------------------------------------------------------------------------------------
//?Admin routes
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateStatus);

//-------------------------------------------------------------------------------------------------
//?Payment Features
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/strip", authUser, placeOrderStrip);

//-------------------------------------------------------------------------------------------------
//!verify payment
orderRouter.post("/verifyStrip", authUser, verifyStripe);

//-------------------------------------------------------------------------------------------------
//? User Features
orderRouter.post("/userOrders", authUser, userOrders);

//-------------------------------------------------------------------------------------------------

export default orderRouter;
