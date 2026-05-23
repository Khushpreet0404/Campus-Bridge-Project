import { College } from "../model/collegeSchema.js";

// create college

export const createCollege = async (req, res, next) => {
  try {
    const { collegeName, address } = req.body;

    console.log("college creation:...",req.body);
    if (!collegeName || !address) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // case 1: one admin can create only one college
    const isAdminExist = await College.findOne({ admin: req.user.id });

    if (isAdminExist) {
      return res.status(400).json({
        message: "Admin can create only one college",
      });
    }

    // case 2: two admins cannot create one (same) college
    const isCollegeExist = await College.findOne({ collegeName: collegeName });

    if (isCollegeExist) {
      return res.status(400).json({
        message: "college already exists",
      });
    }

    const college = await College.create({
      collegeName,
      address,
      admin: req.user.id,
    });
    return res.status(201).json({
      message: "college created successfully",
      college: college,
      admin:req.user
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// get colleges

export const getallColleges = async (req, res, next) => {
  try {
    const colleges = await College.find({});

    if (!colleges || colleges.length === 0) {
      return res.status(400).json({
        message: "No college found",
      });
    }
    return res.status(200).json({
      data: colleges,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};




