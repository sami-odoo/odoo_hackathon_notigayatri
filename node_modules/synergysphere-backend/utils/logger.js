// middleware/utils/logger.js
import fs from 'fs';
import path from 'path';

const logFilePath = path.join(process.cwd(), 'logs', 'app.log');

// Ensure logs folder exists
if (!fs.existsSync(path.dirname(logFilePath))) {
  fs.mkdirSync(path.dirname(logFilePath), { recursive: true });
}

export const logger = {
  info: (message) => {
    console.log(`INFO: ${message}`);
    fs.appendFileSync(logFilePath, `[INFO] ${new Date().toISOString()} - ${message}\n`);
  },
  error: (message) => {
    console.error(`ERROR: ${message}`);
    fs.appendFileSync(logFilePath, `[ERROR] ${new Date().toISOString()} - ${message}\n`);
  },
  debug: (message) => {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`DEBUG: ${message}`);
      fs.appendFileSync(logFilePath, `[DEBUG] ${new Date().toISOString()} - ${message}\n`);
    }
  }
};
