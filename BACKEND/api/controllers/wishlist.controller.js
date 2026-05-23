import { Auth } from "../model/auth.schema.js";

export const addToWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const productId = req.params.id;

    console.log("test wishlist...");

    const user = await Auth.findById(userId);

    if (user.wishlist.includes(productId)) {
      return res.status(400).json({
        message: "Already in wishlist",
      });
    }

    user.wishlist.push(productId);
    await user.save();

    res.status(200).json({
      message: "Added to wishlist",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const productId = req.params.id;

    const user = await Auth.findById(userId);

    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);

    await user.save();

    res.status(200).json({
      message: "Removed from wishlist",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getWishlist = async (req, res) => {
  try {

    const user = await Auth.findById(req.user.id).populate({
      path: "wishlist",
      populate: {
        path: "seller",
        select: "userName profilePic",
      },
    });
console.log("Wishlist",user.wishlist)
 
    res.status(200).json({
      
      data: user.wishlist,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
