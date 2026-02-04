const Wallet = require("../../Models/wallet");
const logger = require("../../utils/logger");
const { sendError } = require("../../utils/responseHelper");

async function addMoneytoWallet(req, res) {
  try {
    const { amount, _id } = req.body;
    
    if (!amount || amount <= 0) {
      return sendError(res, 400, "Invalid amount. Amount must be greater than 0.");
    }
    
    if (!_id) {
      return sendError(res, 400, "User ID is required.");
    }

    let myWallet = await Wallet.findOne({ user: _id });
    if (!myWallet) {
      myWallet = new Wallet({
        user: _id,
        balance: amount,
        transactions: [
          {
            transaction_date: new Date(),
            transaction_type: "credit",
            transaction_status: "completed",
            amount: amount,
          },
        ],
      });
      await myWallet.save();
      return res
        .status(200)
        .json({ success: true, message: "Amount added to wallet " });
    }
    myWallet.balance += +amount;
    const transactions = {
      transaction_date: new Date(),
      transaction_type: "credit",
      transaction_status: "completed",
      amount: amount,
    };

    myWallet.transactions.push(transactions);
    await myWallet.save();
    return res
      .status(200)
      .json({ success: true, message: "Amount added to wallet " });
  } catch (err) {
    logger.error("Error adding money to wallet", err);
    return sendError(res, 500, "Failed to add money to wallet. Please try again.");
  }
}

async function fetchWallet(req, res) {
  try {
    const { _id } = req.query;
    let myWallet = await Wallet.findOne({ user: _id });
    if (!myWallet) {
      myWallet = new Wallet({
        user: _id,
        balance: 0,
      });
      await myWallet.save();
      return res.status(200).json({ success: true, myWallet });
    }
    return res.status(200).json({ success: true, myWallet });
  } catch (err) {
    logger.error("Error fetching wallet", err);
    return sendError(res, 500, "Failed to fetch wallet. Please try again.");
  }
}

module.exports = { addMoneytoWallet, fetchWallet };
