require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const path = require("path");

// Validate required environment variables
const requiredEnvVars = [
  "DATABASE_ORIGIN",
  "BACKEND_PORT",
  "FRONTEND_ORIGIN",
  "ACCESS_TOKEN_KEY",
  "REFRESH_TOKEN_KEY",
  "EMAIL_SENDER",
  "APP_PASSWORD",
];

const missingEnvVars = requiredEnvVars.filter((varName) => !process.env[varName]);

if (missingEnvVars.length > 0) {
  console.error("❌ Missing required environment variables:");
  missingEnvVars.forEach((varName) => {
    console.error(`   - ${varName}`);
  });
  console.error("\nPlease set these variables in your .env file.");
  process.exit(1);
}

console.log("✅ All required environment variables are set.");

app.use(express.json());

// Request logging middleware
const requestLogger = require("./Middleware/requestLogger");
app.use(requestLogger);

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);
app.use(cookieParser());

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_ORIGIN, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    const logger = require("./utils/logger");
    logger.info("Connected to the database successfully!");
  } catch (err) {
    const logger = require("./utils/logger");
    logger.error("Failed to connect to the database", err);
  }
};

connectToDB();

const userRoute = require("./Routes/userRoute");
const adminRoute = require("./Routes/adminRoute");

app.use("/user", userRoute);
app.use("/admin", adminRoute);
app.use("/health",(req,res)=>{
  return res.send("All Good Captain!")
});

app.listen(process.env.BACKEND_PORT, () => {
  const logger = require("./utils/logger");
  logger.info(`App running on port ${process.env.BACKEND_PORT}`);
});
