import morgan from "morgan";
import chalk from "chalk";

// 🎯 Custom token for colored status
morgan.token("colored-status", (req, res) => {
  const status = res.statusCode;

  if (status >= 500) return chalk.red(status);
  if (status >= 400) return chalk.yellow(status);
  if (status >= 300) return chalk.cyan(status);
  if (status >= 200) return chalk.green(status);

  return chalk.white(status);
});

const customMorgan = morgan((tokens, req, res) => {
  const method = chalk.green.bold(tokens.method(req, res));
  const url = chalk.white(tokens.url(req, res));
  const status = tokens["colored-status"](req, res);
  const time = chalk.magenta(tokens["response-time"](req, res) + " ms");
  const date = chalk.gray(new Date().toLocaleTimeString());

  return `${date} ${method} ${url} ${status} - ${time}`;
});

export default customMorgan;