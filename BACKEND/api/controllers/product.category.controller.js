import { category } from "../../utils/product.category.js";

export const getCategory = async(req, res) => {
  try {
    await res.status(200).json({
      data: category,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
 