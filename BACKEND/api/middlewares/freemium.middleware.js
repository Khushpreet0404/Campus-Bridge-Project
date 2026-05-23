import { Auth } from "../model/auth.schema.js";
import Product from "../model/product.schema.js";

export const freemium = async (req, res, next) => {
  try {
    // addProduct controller

    const userId = req.user.id;

    // count user's listings
    // const totalListings = await Product.countDocuments({ seller: userId });
    const totalListings = await Product.countDocuments({
      seller: userId,
      inStock: true
    });

    const user1 = await Auth.findById(userId);

    // check limit 
    if (!user1.isPremium && totalListings >= user1.listingLimit-1) {
      return res.status(403).json({
        message: "Listing limit reached. Upgrade to add more products.",
      });
    }
  
    // continue creating product
    next()
  } catch (err) { 
    res.json(500).json({
      message: err.message,
    });
  } 
};
