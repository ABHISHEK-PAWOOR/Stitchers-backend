const Wallet = require("../Models/wallet");
const mongoose = require("mongoose");
const logger = require("./logger");

async function refundAmounttoWallet(userId, refundAmt) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const _id = userId;
    const amount = refundAmt;

    let myWallet = await Wallet.findOne({ user: _id }).session(session);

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
      await myWallet.save({ session });
    } else {
      myWallet.balance += +amount;
      const transactions = {
        transaction_date: new Date(),
        transaction_type: "credit",
        transaction_status: "completed",
        amount: amount,
      };

      myWallet.transactions.push(transactions);
      await myWallet.save({ session });
    }

    await session.commitTransaction();
    return myWallet;
  } catch (err) {
    await session.abortTransaction();
    logger.error("Error refunding amount to wallet", err);
    throw err;
  } finally {
    session.endSession();
  }
}

module.exports = { refundAmounttoWallet };
