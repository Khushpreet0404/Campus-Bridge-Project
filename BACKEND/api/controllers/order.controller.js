// import Order from "../models/order.model.js";

// export const createOrder = async (req, res) => {
//   try {
//     const { product, seller } = req.body;

//     const order = await Order.create({
//       product,
//       buyer: req.user._id,
//       seller,
//     });

//     res.status(201).json(order);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const sellerOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ seller: req.user._id })
//       .populate("buyer", "name profilePic email")
//       .populate("product");

//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// export const acceptOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);

//     order.status = "accepted";
//     await order.save();

//     res.json({ message: "Order accepted" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const getOrderDetails = async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("buyer")
//     .populate("seller")
//     .populate("product");

//   let response = {
//     product: order.product,
//     status: order.status,
//     seller: {
//       name: order.seller.name,
//       profilePic: order.seller.profilePic,
//     },
//   };

//   // 🔥 unlock after approval
//   if (order.status === "accepted") {
//     response.buyer = {
//       name: order.buyer.name,
//       email: order.buyer.email,
//     };
//   }

//   res.json(response);
// }; 



import Order from "../model/order.schema.js";
import Product from "../model/product.schema.js";

export const placeOrder = async (req, res) => {
  try {
    console.log("order start...")
    const productId = req.params.id;

    console.log("req.body:",req.body)
    console.log("req.params:",req.params)

    const product = await Product.findById(productId);

    if (!product || !product.inStock) {
      return res.status(400).json({
        message: "Product not available",
      });
    }

    // ❌ Prevent buying own product
    if (product.seller.toString() === req.user.id) {
      return res.status(400).json({
        message: "You cannot buy your own product",
      });
    }

    const order = await Order.create({
      product: productId,
      buyer: req.user.id,
      seller: product.seller,
    });

    return res.status(201).json({
      message: "Order placed",
      data: order,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const getBuyerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate("product")
      .populate("seller", "userName email phone");

    return res.status(200).json({ data: orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
 
 

export const getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ seller: req.user.id })
      .populate("product")
      .populate("buyer", "userName email phone");

    return res.status(200).json({ data: orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// export const acceptOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id).populate("product");

//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     if (order.seller.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Not allowed" });
//     }

//     order.status = "accepted";

//     // 🔥 decrease quantity
//     const product = await Product.findById(order.product._id);
//     product.quantity -= 1;

//     if (product.quantity <= 0) {
//       product.inStock = false;
//     }

//     await product.save();
//     await order.save();

//     return res.json({
//       message: "Order accepted",
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


export const acceptOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await Order.findById(orderId).populate("product");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // ✅ Only seller can accept
    if (order.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // ✅ Prevent double accept
    if (order.status !== "pending") {
      return res.status(400).json({ message: "Order already processed" });
    }

    const product = await Product.findById(order.product._id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🚫 Prevent accepting if already out of stock
    if (!product.inStock || product.quantity <= 0) {
      return res.status(400).json({
        message: "Product is out of stock",
      });
    }

    // ✅ UPDATE ORDER STATUS
    order.status = "accepted";
    await order.save();

    // ✅ UPDATE PRODUCT
    product.quantity -= 1;

    if (product.quantity <= 0) {
      product.quantity = 0;        // 🔥 prevent negative
      product.inStock = false;
    }

    await product.save();

    // ✅ Reject all other pending orders
    await Order.updateMany(
      {
        product: order.product._id,
        _id: { $ne: order._id },
        status: "pending",
      },
      { status: "rejected" }
    );

    return res.status(200).json({
      message: "Order accepted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const rejectOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    order.status = "rejected";
    await order.save();

    return res.json({
      message: "Order rejected",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};  