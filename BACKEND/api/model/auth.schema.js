import mongoose from "mongoose";
import bcrypt from "bcrypt";

const authSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      // unique:true,
    },
    password: {
      type: String,
      required: true,
    },
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    idCard: {
      url: String,
      public_id: String,
    },
    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    profilePic: {
      url: String,
      public_id: String,
    },
    phone: {
      type: String,
      default: "",
    },

    course: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
    },
    // User model - for freemium 
    isPremium: {
      type: Boolean,
      default: false,
    },
    listingLimit: {
      type: Number,
      default: 5,
    },
  },
  {
    timestamps: true,
  },
);

authSchema.pre("save", async function () {
  try {
    if (!this.isModified("password")) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (err) {
    console.log(err);
  }
});

authSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const Auth = mongoose.model("Auth", authSchema);
