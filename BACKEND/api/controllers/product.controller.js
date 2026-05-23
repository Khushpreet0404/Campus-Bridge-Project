import { Auth } from "../model/auth.schema.js";
import Product from "../model/product.schema.js";
import jwt from "jsonwebtoken";

//CRUD

//create:

export const createProduct = async (req, res, next) => {
  try {


    const { title, description, price, quantity, category } = req.body;

    if (!title || !price || !description || !quantity || !category) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    console.log("req.user...",req.user)

    const user = req.user;
    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const images =
      req.files?.map((file) => ({
        url: file.path,
        public_id: file.filename,
      })) || [];

    console.log(images, "TEST...");

    const product = await Product.create({
      title,
      description,
      price,
      images,
      quantity,
      category,
      seller: user._id,
      college: user.college,
    });
    res.status(201).json({
      message: "Product created successfully",
      data: product,
    });

    // console.log("req.user  :  ", req.user);
    // console.log("req.body  :  ", req.body);
    // console.log("req.files  :  ", req.files);
    // console.log(req.file);   //gives undefined
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

//read:

// export const getAllProducts = async (req, res, next) => {
//   try {
//     let filters = {
//       inStock: true,
//     };

//     const token = req.cookies?.token;

//     if (token) {
//       const decoded = await jwt.verify(token, process.env.JWT_SECRET);
//       filters.seller = { $ne: decoded.id };
//     }

//     const products = await Product.find(filters).sort({
//       createdAt: -1,
//     });
//     if (!products && products.length === 0) {
//       return res.status(404).json({
//         message: "No Products Available",
//       });
//     }
//     return res.status(200).json({
//       data: products,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       message: err.message,
//     });
//   }
// };

export const getAllProducts = async (req, res) => {
  try {
    const { search, category, min, max, inStock } = req.query;

    let filters = {};

    // ✅ Default: show only in-stock (optional)
    filters.inStock = true;

    // 🔍 SEARCH
    if (search) {
      filters.title = {
        $regex: search,
        $options: "i",
      };
    }

    // 📂 CATEGORY
    if (category) {
      filters.category = category;
    }

    // 💰 PRICE
    if (min || max) {
      filters.price = {};
      if (min) filters.price.$gte = Number(min);
      if (max) filters.price.$lte = Number(max);
    }

    // 📦 STOCK (override default if provided)
    // if (inStock === "true") filters.inStock = true;
    if (!inStock) {
      filters.inStock = true;
    }
    if (inStock === "false") filters.inStock = false;

    // ❌ Hide own products
    const token = req.cookies?.token;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      filters.seller = { $ne: decoded.id };
      // filters.seller = {
      //   $ne: new mongoose.Types.ObjectId(decoded.id),
      // }; 
    }

    const products = await Product.find(filters)
      .populate({
        path: "seller",
        select: "userName profilePic",
      })
      .sort({ createdAt: -1 });

      console.log("products...",products)

    return res.status(200).json({
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "seller",
      "userName profilePic",
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({ data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// read:

export const getMyListing = async (req, res, next) => {
  try {
    let filter = {
      seller: req.user.id,
    };
    const products = await Product.find(filter)
      .populate("seller", "userName profilePic")
      .sort({
        createdAt: -1,
      });
    return res.status(200).json({
      data: products,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // 🔒 Ownership check (VERY IMPORTANT)
    if (product.seller.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to delete this product",
      });
    }

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Product deleted successfully",
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};


