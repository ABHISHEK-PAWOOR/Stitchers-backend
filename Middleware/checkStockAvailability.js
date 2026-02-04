const Product = require("../Models/product");
const logger = require("../utils/logger");
const { sendError } = require("../utils/responseHelper");

async function checkStockAvailability(req, res, next) {
  try {
    const { cartItems } = req.body;

    for (const item of cartItems) {
      const product = await Product.findById(item.productId._id);
      if (product) {
        const currentProduct = product.sizes.find((s) => s.size === item.size);
        if (currentProduct && currentProduct.stock < item.qty) {
          return res.status(400).json({
            success: false,
            message: `Currently quantity of the ${product.name} for ${item.size} is stock out!!`,
          });
        }
      }
    }
    next();
  } catch (error) {
    logger.error("Error checking stock availability", error);
    return sendError(res, 500, "Failed to check stock availability. Please try again.");
  }
}

module.exports = checkStockAvailability;
