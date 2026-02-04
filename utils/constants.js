// Application Constants

// Token expiration times (in milliseconds)
const TOKEN_EXPIRATION = {
  ACCESS_TOKEN: 15 * 60 * 1000, // 15 minutes
  REFRESH_TOKEN: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// Order delivery settings
const ORDER_SETTINGS = {
  DEFAULT_DELIVERY_DAYS: 7, // Days after order placement
};

// Referral settings
const REFERRAL = {
  REWARD_AMOUNT: 200, // Amount in wallet for referral
  CODE_PREFIX: "SNTC", // Prefix for referral codes
  CODE_LENGTH: 6, // Length of referral code
};

// Cart settings
const CART = {
  MAX_QUANTITY_PER_ITEM: 5, // Maximum quantity per cart item
};

// OTP settings
const OTP = {
  LENGTH: 5, // OTP length
  EXPIRATION_MINUTES: 2, // OTP expiration in minutes
};

// Pagination defaults
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 5,
};

// Email settings
const EMAIL = {
  FROM_NAME: "Abhishek P",
  SMTP_HOST: "smtp.gmail.com",
};

module.exports = {
  TOKEN_EXPIRATION,
  ORDER_SETTINGS,
  REFERRAL,
  CART,
  OTP,
  PAGINATION,
  EMAIL,
};
