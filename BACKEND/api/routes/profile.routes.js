import express from "express";
import { getProfile, updateProfile, uploadProfile } from "../controllers/profile.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.get("/", protect, getProfile);
router.put("/update-profile", protect, updateProfile);
router.post("/upload-profile",protect, upload.single("image"),uploadProfile)

export default router; 


// (req, res, next) => {
//      upload.single("image",1)(req, res, (err) => {
//       if (err) {
//         console.log("MULTER ERROR:", err);
//         return res.status(500).json({ message: err.message });
//       }
//       next();
//     });
//   }