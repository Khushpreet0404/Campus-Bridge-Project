
import cloudinary from "../../config/cloudinary.js";
import { Auth } from "../model/auth.schema.js";
// ✅ GET PROFILE
export const getProfile = async (req, res) => {
  try {
    const user = await Auth.findById(req.user.id).select("-password");

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { userName, email, phone, course, department, avatar } = req.body;

    const user = await Auth.findById(req.user.id);

    // TEXT FIELDS
    if (userName) user.userName = userName;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (course) user.course = course;
    if (department) user.department = department;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated",
      data: user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const uploadProfile = async (req, res) => {
console.log("req.file....",req.file)
console.log("CONTENT TYPE:", req.headers["content-type"]);

  try {
    // ✅ check file
    if (!req.file) {
      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    console.log("req.file....",req.file)

    // 🔥 req.file comes from multer (already uploaded to cloudinary)
    const image = {
      url: req.file.path,        // cloudinary url
      public_id: req.file.filename, // cloudinary public_id
    };

    // ✅ find user
    const user = await Auth.findById(req.user.id);

    // // 🔥 delete old image (important)
    // if (user?.profilePic?.public_id) {
    //   await cloudinary.uploader.destroy(user.profilePic.public_id);
    // }
console.log(user)
    // ✅ update profile pic
    user.profilePic = image;
    await user.save();

    console.log(user.profilePic)

    return res.status(200).json({
      message: "Profile picture updated",
      data: user.profilePic,
    });
  } catch (err) {
    console.log("PROFILE PIC ERROR:", err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

