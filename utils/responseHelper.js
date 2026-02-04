// Standardized Response Helper Functions

/**
 * Send a success response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code (default: 200)
 * @param {string} message - Success message
 * @param {Object} data - Optional data to include in response
 */
const sendSuccess = (res, statusCode = 200, message, data = null) => {
  const response = {
    success: true,
    message,
  };
  if (data !== null) {
    response.data = data;
  }
  return res.status(statusCode).json(response);
};

/**
 * Send an error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code (default: 500)
 * @param {string} message - Error message
 * @param {Object} error - Optional error details (only in development)
 */
const sendError = (res, statusCode = 500, message, error = null) => {
  const response = {
    success: false,
    message,
  };
  // Only include error details in development
  if (error && process.env.NODE_ENV !== "production") {
    response.error = error.message || error;
  }
  return res.status(statusCode).json(response);
};

/**
 * Send a validation error response
 * @param {Object} res - Express response object
 * @param {string} message - Validation error message
 * @param {Array} errors - Optional array of validation errors
 */
const sendValidationError = (res, message, errors = null) => {
  const response = {
    success: false,
    message,
  };
  if (errors) {
    response.errors = errors;
  }
  return res.status(400).json(response);
};

/**
 * Send an unauthorized response
 * @param {Object} res - Express response object
 * @param {string} message - Unauthorized message (default: "Unauthorized")
 */
const sendUnauthorized = (res, message = "Unauthorized") => {
  return res.status(401).json({
    success: false,
    message,
  });
};

/**
 * Send a not found response
 * @param {Object} res - Express response object
 * @param {string} message - Not found message (default: "Resource not found")
 */
const sendNotFound = (res, message = "Resource not found") => {
  return res.status(404).json({
    success: false,
    message,
  });
};

/**
 * Send a forbidden response
 * @param {Object} res - Express response object
 * @param {string} message - Forbidden message (default: "Forbidden")
 */
const sendForbidden = (res, message = "Forbidden") => {
  return res.status(403).json({
    success: false,
    message,
  });
};

module.exports = {
  sendSuccess,
  sendError,
  sendValidationError,
  sendUnauthorized,
  sendNotFound,
  sendForbidden,
};
