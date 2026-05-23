import { Auth } from "../model/auth.schema.js";
import { genToken } from "../../utils/genToken.js";
import { College } from "../model/collegeSchema.js";

export const signup = async (req, res, next) => {
  try {
    console.log("conroller....")
    console.log("req.body....",req.body);
    const { userName, email, password, college, isVerified, role } = req.body;


    console.log("college recieved", college);

    if (!userName || !email || !password) {
      return res.status(400).json({
        message: "All Fields are required",
      });
    }

    const isUserExist = await Auth.findOne({ email });
    if (isUserExist) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const idCard = req.file
      ? {
          url: req.file.path,
          public_id: req.file.filename,
        }
      : null;

    const user = await Auth.create({
      userName,
      email,
      password,
      college,
      isVerified,
      role,
      idCard,
    });

    // console.log("req.user: ", req.user);
    // console.log("req.body: ", req.body);
    // console.log("req.files: ", req.files);

    return res.status(201).json({
      id: user._id,
      message: "User Registered Successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Password is incorrect",
      });
    }

    // check is verified
    if (user.isVerified === false) {
      return res.status(400).json({
        message: "You can Sign in once the admin has verified you.",
      });
    }

    const token = await genToken(
      user._id,
      user.role,
      user.college ? user.college : null,
    );

    if (!token) {
      return res.status(400).json({
        message: "Token is not found",
      });
    }

    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({
        id: user._id,
        message: "Signed in successfully",
      });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const getUser = async (req, res, next) => {
  try {
    const user = await Auth.findById(req.user.id).select("-password"); // -password -> deselect password
    console.log(user);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const signout = async (req, res) => {
  try {
    res.clearCookie("token").status(200).json({
      message: "Signout successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get all user for admin to verify:
export const getAllusers = async (req, res, next) => {
  try {
    const college = await College.findOne({ admin: req.user.id });

    if (!college) {
      return res.status(400).json({
        message: "Please add college first",
      });
    }

    const users = await Auth.find({
      role: "user",
      college: college._id,
    }).select("-password");
    if (!users && users.length === 0) {
      return res.status(400).json({
        message: "No Users found",
      });
    }
    return res.status(200).json({
      data: users,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// update user isVerified true by admin:
export const isVerifiedUser = async (req, res, next) => {
  try {
    console.log(req.params);
    const updated_user = await Auth.findByIdAndUpdate(
      req.params.id,
      { $set: { isVerified: true } },
      { new: true },
    );
    return res.json({
      message: "User verified successfully",
      data: updated_user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};



export const getMyCollege = async (req, res) => {
  const college = await College.findOne({ admin: req.user.id });

  if (!college) {
    return res.status(404).json({
      message: "No college found",
    });
  }

  res.status(200).json({ data: college });
};


// GET /auth/admin/stats

export const getAdminStats = async (req, res) => {
  try {
    const college = await College.findOne({ admin: req.user.id });

    const total = await Auth.countDocuments({
      role: "user",
      college: college._id,
    });

    const verified = await Auth.countDocuments({
      role: "user",
      college: college._id,
      isVerified: true,
    });

    const pending = total - verified;

    res.json({
      total,
      verified,
      pending,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// update profile



