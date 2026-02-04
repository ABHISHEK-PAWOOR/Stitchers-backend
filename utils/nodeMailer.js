const nodemailer = require("nodemailer");
const mailSender = async (email, title, body) => {
  try {
    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      auth: {
        user: process.env.EMAIL_SENDER,
        pass: process.env.APP_PASSWORD,
      },
    });
    let info = await transporter.sendMail({
      from: "Abhishek P",
      to: email,
      subject: title || "OTP VERIFICATION FROM STITCHERS",
      html: body,
    });
    return info;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
module.exports = { mailSender };