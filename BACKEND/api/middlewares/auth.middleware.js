import jwt from "jsonwebtoken";
import { Auth } from "../model/auth.schema.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    // console.log(token)
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }
    // req.user = decoded;
    req.user = await Auth.findById(decoded.id);

    next();
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

//check admin
export const isAdmin = async (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Acesss denied",
      });
    }
    next();
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

//check user
export const isUser = async (req, res, next) => {
  try {
    if (req.user.role !== "user") {
      return res.status(403).json({
        message: "Acesss denied",
      });
    }
    return next();
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
