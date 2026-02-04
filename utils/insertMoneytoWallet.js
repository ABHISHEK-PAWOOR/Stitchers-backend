const Wallet = require("../Models/wallet");
const mongoose = require("mongoose");
const logger = require("./logger");

async function inserMoneytoWallet(amount, _id) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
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
  } catch (error) {
    await session.abortTransaction();
    logger.error("Error inserting money to wallet", error);
    throw error;
  } finally {
    session.endSession();
  }
}

module.exports = { inserMoneytoWallet };
