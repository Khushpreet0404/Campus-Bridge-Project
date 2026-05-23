import express from "express";
import upload from "../middlewares/multer.js";
import {
  deleteProduct,
  getSingleProduct,
} from "../controllers/product.controller.js";

import {
  createProduct,
  getAllProducts,
  getMyListing,
} from "../controllers/product.controller.js";
import { isUser, protect } from "../middlewares/auth.middleware.js";
import { freemium } from "../middlewares/freemium.middleware.js";

const router = express.Router();

router.post(
  "/create",
  protect,
  isUser,
  freemium,
  (req, res, next) => {
    upload.array("images", 5)(req, res, (err) => {
      if (err) {
        console.log("MULTER ERROR:", err);
        return res.status(500).json({ message: err.message });
      }
      next();
    });
  },
  createProduct,
);
router.get("/get-all", getAllProducts);
router.get("/get-mylisting", protect, isUser, getMyListing);
router.delete("/delete/:id", protect, deleteProduct);

router.get("/:id", getSingleProduct);

export default router;
