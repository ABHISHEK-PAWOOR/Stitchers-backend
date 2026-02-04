const bcrypt = require("bcrypt");
const Admin = require("../../Models/admin");
const generateAccessToken = require("../../utils/generateAccessToken");
const generateRefreshToken = require("../../utils/generateRefreshToken");
const logger = require("../../utils/logger");
const { sendError } = require("../../utils/responseHelper");

async function createAdmin(req, res) {
  try {
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || "admin";
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await Admin.create({
      email: req.params.email,
      password: hashedPassword,
      role: "admin",
    });

    logger.info("Admin user created successfully");
    return res.status(201).json({
      success: true,
      message: "Admin user created successfully",
    });
  } catch (error) {
    logger.error("Error creating admin user", error);
    return sendError(res, 500, "Failed to create admin user", error);
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const adminData = await Admin.findOne({ email });
    if (!adminData) {
      return res.status(401).json({
        success: false,
        message: "Not a Admin or invalid credentials",
      });
    }
    const matchPass = await bcrypt.compare(password, adminData.password);
    if (!matchPass) {
      return res.status(401).json({
        success: false,
        message: "Not a Admin or invalid credentials",
      });
    }
    if (adminData.role != "admin") {
      return res.status(401).json({
        success: false,
        message: "Not a Admin or invalid credentials",
      });
    }
    const accessToken = generateAccessToken(adminData._id);
    const refreshToken = generateRefreshToken(adminData._id);

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("adminAccessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "Strict",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("adminRefreshToken", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    adminData.password = undefined;
    return res.status(200).json({
      success: true,
      message: "Login Successful, Welcome Back",
      adminData,
    });
  } catch (err) {
    logger.error("Unexpected error during admin login", err);
    return sendError(res, 500, "Internal server error. Please try again later.");
  }
}

module.exports = {
  createAdmin,
  login,
};
