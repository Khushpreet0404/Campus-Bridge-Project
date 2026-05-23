import express from "express";
import {
  placeOrder,
  getBuyerOrders,
  getSellerOrders,
  acceptOrder,
  rejectOrder,
} from "../controllers/order.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post("/place/:id", protect, placeOrder);

router.get("/buyer", protect, getBuyerOrders);
router.get("/seller", protect, getSellerOrders);

router.post("/accept/:id", protect, acceptOrder);
router.post("/reject/:id", protect, rejectOrder);

export default router;