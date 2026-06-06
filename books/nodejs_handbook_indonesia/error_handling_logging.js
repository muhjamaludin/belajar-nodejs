import pino, { destination } from "pino";

var x = 4;
var y = 0;

try {
  var hasil = x / y;
  if (hasil == Infinity)
    throw new Error("Bilangan tidak boleh dibagi dengan nol");
} catch (err) {
  console.error(err);
  // Menampilkan nama Error
  console.error(err.name);
  // Menampilkan pesan Error
  console.error(err.message);
  // Menampilak stack Error
  console.error(err.stack);
}
console.log("--".repeat(20));

console.log("Logging");
var logger = pino({
  transport: {
    target: "pino/file",
    options: {
      //   colorize: true,
      destination: "./logs/app.log",
      mkdir: true,
    },
  },
});
logger.info("Application is running");
logger.warn("Module cannot be loaded");
logger.error("Saved data was error");
logger.fatal("Server could not process");
logger.debug("Some debug messages");
