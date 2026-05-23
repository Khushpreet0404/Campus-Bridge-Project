import mongoose from "mongoose";
import Order from "../model/order.schema.js";
import Product from "../model/product.schema.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    // ---------------------------
    // ORDERS (BUYER SIDE) - SINGLE QUERY
    // ---------------------------
    const buyerOrders = await Order.find({ buyer: userId });

    const orderStats = {
      total: buyerOrders.length,
      pending: buyerOrders.filter((o) => o.status === "pending").length,
      accepted: buyerOrders.filter((o) => o.status === "accepted").length,
      rejected: buyerOrders.filter((o) => o.status === "rejected").length,
    };

    // ---------------------------
    // LISTINGS (SELLER SIDE)
    // ---------------------------
    const products = await Product.find({ seller: userId });

    const soldOrders = await Order.find({
      seller: userId,
      status: "accepted",
    });

    const soldProductIds = new Set(soldOrders.map((o) => o.product.toString()));

    const listingsStats = {
      total: products.length,
      sold: 0,
      remaining: 0,
    };

    products.forEach((p) => {
      if (soldProductIds.has(p._id.toString())) {
        listingsStats.sold++;
      } else {
        listingsStats.remaining++;
      }
    });

    // ---------------------------
    // EXPENSE (BUYER)
    // ---------------------------
    const expenseResult = await Order.aggregate([
      {
        $match: {
          buyer: userId,
          status: "accepted",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $group: {
          _id: null,
          totalExpense: {
            $sum: { $multiply: ["$product.price", "$quantity"] },
          },
        },
      },
    ]);

    const expense = expenseResult[0]?.totalExpense || 0;

    // ---------------------------
    // REVENUE (SELLER)
    // ---------------------------
    const revenueResult = await Order.aggregate([
      {
        $match: {
          seller: userId,
          status: "accepted",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: { $multiply: ["$product.price", "$quantity"] },
          },
        },
      },
    ]);

    const revenue = revenueResult[0]?.totalRevenue || 0;

    const dailyRevenueRaw = await Order.aggregate([
      {
        $match: {
          seller: userId,
          status: "accepted",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          revenue: {
            $sum: { $multiply: ["$product.price", "$quantity"] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const dailyRevenue = dailyRevenueRaw.map((item) => ({
      day: item._id,
      revenue: item.revenue,
    }));

    const dailySoldRaw = await Order.aggregate([
      {
        $match: {
          seller: userId,
          status: "accepted",
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          sold: { $sum: "$quantity" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const dailyProductsSold = dailySoldRaw.map((item) => ({
      day: item._id,
      sold: item.sold,
    }));

    const userName = req.user.userName

    // ---------------------------
    // FINAL RESPONSE
    // ---------------------------
    res.json({
      expense,
      revenue,
      orders: orderStats,
      listings: listingsStats,
      dailyRevenue,
      dailyProductsSold,  
      userName
    }); 
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Dashboard error" });
  }
};
