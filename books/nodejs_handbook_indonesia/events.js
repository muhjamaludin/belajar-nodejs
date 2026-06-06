import EventEmitter from "node:events";

var myEmitter = new EventEmitter.EventEmitter();

var koneksi = function (id) {
  console.log("Klien id : " + id);
};
myEmitter.on("connection", koneksi);

myEmitter.on("message", function (psn) {
  console.log("pesan", psn);
});

myEmitter.emit("connection", 6);
//hapus event
myEmitter.removeListener("connection", koneksi);
myEmitter.emit("connection", 8);
myEmitter.emit("message", "ini pesan pertama");
myEmitter.emit("message", "ini pesan kedua");
myEmitter.emit("message", "selamat datang di nodejs");
