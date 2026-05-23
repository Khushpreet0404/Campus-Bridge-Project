import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    images: [
      {
        url: String,
        public_id: String,
      },
    ],
    quantity: {
      type: Number,
      default: 1,
    },
    category: {
      type: String,
    }, 
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
      required:true
    },
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required:true,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("Product", productSchema);
export default Product;
