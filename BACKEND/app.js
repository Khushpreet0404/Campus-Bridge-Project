import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./api/routes/auth.routes.js";
import collegeRouter from "./api/routes/college.routes.js";
import cookieParser from "cookie-parser";
import productRouter from "./api/routes/product.routes.js";
import categoryRouter from "./api/routes/category.routes.js"

import orderRouter from "./api/routes/order.routes.js";

import profileRouter from "./api/routes/profile.routes.js";
import dashboardRouter from "./api/routes/dashboard.routes.js";



//config:
dotenv.config(); // it will return process object

const app = express();

// middleware:    // - use app.use() when adding middleware

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173","http://localhost:5174", "http://127.0.0.1:5174"],
    credentials: true,
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
// app.use(express.json()); //built in middleware
app.use(cookieParser()); //third party middleware 

//routes:

app.use("/api/auth", authRouter);
app.use("/api/college", collegeRouter);
app.use("/api/products", productRouter);
app.use("/api/addProduct", categoryRouter);

app.use("/api/orders", orderRouter);

app.use("/api/auth/profile", profileRouter);

app.use("/api/dashboard",dashboardRouter)
 

import multer from "multer";

app.use((err, req, res, next) => {
  console.log("ERROR:", err); // 🔥 super useful

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      message: err.message,
    });
  }

  return res.status(500).json({
    message: err.message,
  });
});

//api:

// http://localhost:3000/api/auth/signup
// http://localhost:3000/api/college/admin
// http://localhost:3000/api/products

export default app;
