import winston from "winston";
import chalk from "chalk";

// 🎨 Custom color function per level
const levelColor = (level: string) => {
  switch (level) {
    case "error":
      return chalk.red.bold(level);
    case "warn":
      return chalk.yellow.bold(level);
    case "info":
      return chalk.green.bold(level);
    case "http":
      return chalk.magenta.bold(level);
    case "debug":
      return chalk.blue.bold(level);
    default:
      return chalk.white(level);
  }
};

// 🧠 Custom format
const customFormat = winston.format.printf(({ level, message, timestamp, stack }) => {
  const time = chalk.gray(timestamp);
  const lvl = levelColor(level);
  const msg = stack || message; // show stack if error

  return `${time} ${lvl}: ${msg}`;
});

// 🏗 Logger
const logger = winston.createLogger({
  level: "debug",
  format: winston.format.combine(
    winston.format.timestamp({ format: "HH:mm:ss" }),
    customFormat
  ),
  transports: [
    new winston.transports.Console()
  ]
});

export default logger;