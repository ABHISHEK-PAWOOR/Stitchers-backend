// Simple logging utility
// In production, consider using a proper logging library like winston or pino

const logLevels = {
  ERROR: "ERROR",
  WARN: "WARN",
  INFO: "INFO",
  DEBUG: "DEBUG",
};

const getTimestamp = () => {
  return new Date().toISOString();
};

const formatMessage = (level, message, data = null) => {
  const timestamp = getTimestamp();
  let logMessage = `[${timestamp}] [${level}] ${message}`;
  if (data) {
    logMessage += ` ${JSON.stringify(data)}`;
  }
  return logMessage;
};

const logger = {
  error: (message, error = null) => {
    const data = error
      ? {
          message: error.message,
          stack: process.env.NODE_ENV !== "production" ? error.stack : undefined,
        }
      : null;
    console.error(formatMessage(logLevels.ERROR, message, data));
  },

  warn: (message, data = null) => {
    console.warn(formatMessage(logLevels.WARN, message, data));
  },

  info: (message, data = null) => {
    console.log(formatMessage(logLevels.INFO, message, data));
  },

  debug: (message, data = null) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(formatMessage(logLevels.DEBUG, message, data));
    }
  },
};

module.exports = logger;
