import express from "express";
import { getAdminStats, getAllusers, getMyCollege, getUser, isVerifiedUser, signin, signout, signup } from "../controllers/auth.controller.js";
import { isAdmin, protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/multer.js";

import { addToWishlist, getWishlist, removeFromWishlist } from "../controllers/wishlist.controller.js";


const router = express.Router();

//http methods
 
router.post("/signup", upload.single("idCard",1),signup);
router.post("/signin", signin);
router.get("/get-user",protect,getUser)
router.post("/signout",signout)

 
// admin :
router.get("/admin/get-users",protect,isAdmin,getAllusers)
// http:localhost:3000/auth/get-users
router.post("/admin/verify-user/:id",protect,isAdmin,isVerifiedUser)  
//get my college - by admin 
router.get("/admin/getmy-college",protect,isAdmin,getMyCollege)
// for admin profile - stats
router.get("/admin/stats", protect, isAdmin, getAdminStats);


router.post("/wishlist/:id", protect, addToWishlist); 
router.delete("/wishlist/:id", protect, removeFromWishlist);
router.get("/wishlist", protect, getWishlist);

export default router;
  