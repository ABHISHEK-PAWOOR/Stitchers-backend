const { sendValidationError } = require("../utils/responseHelper");

// Basic input validation middleware
const validateRegister = (req, res, next) => {
  const { name, email, phone, password } = req.body;
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push("Name is required");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Valid email is required");
  }
  if (!phone || isNaN(phone)) {
    errors.push("Valid phone number is required");
  }
  if (!password || password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  if (errors.length > 0) {
    return sendValidationError(res, "Validation failed", errors);
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Valid email is required");
  }
  if (!password) {
    errors.push("Password is required");
  }

  if (errors.length > 0) {
    return sendValidationError(res, "Validation failed", errors);
  }
  next();
};

const validateOrder = (req, res, next) => {
  const {
    user,
    cartItems,
    total_amount,
    shipping_address,
    payment_method,
    cart_id,
  } = req.body;
  const errors = [];

  if (!user) {
    errors.push("User ID is required");
  }
  if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
    errors.push("Cart items are required");
  }
  if (!total_amount || total_amount <= 0) {
    errors.push("Valid total amount is required");
  }
  if (!shipping_address || !shipping_address.address || !shipping_address.pincode) {
    errors.push("Valid shipping address is required");
  }
  if (!payment_method || !["Razor Pay", "wallet", "Cash on Delivery"].includes(payment_method)) {
    errors.push("Valid payment method is required");
  }
  if (!cart_id) {
    errors.push("Cart ID is required");
  }

  if (errors.length > 0) {
    return sendValidationError(res, "Validation failed", errors);
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateOrder,
};
