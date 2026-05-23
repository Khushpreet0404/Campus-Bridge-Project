import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";

import cloudinary from "../../config/cloudinary.js";



// const storage = new CloudinaryStorage({
//   cloudinary,
//   params: {
//     folder: "CampusMarketPlace",
//     allowed_formats: ["jpg", "jpeg", "png", "webp"],
//   },
// });

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    return {
      folder: "CampusMarketPlace",
      allowed_formats: ["jpg", "jpeg", "png", "webp","avif"],
      resource_type: "image",
    };
  },
});

// const upload = multer({ storage });

const upload =  multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});
console.log("file upload...")

export default upload;
 