import fs, { existsSync } from "node:fs";

fs.readFile("json.js", "utf-8", function (err, data) {
  if (err) throw err;
  console.log(data);
});

const data = "Belajar menulis ke dalam file";
// fs.writeFile("data.log", data, function (err) {
//   if (err) throw err;
//   console.log("Berhasil Menulis");
// });

fs.appendFile("data.log", "Append file\n", function (err) {
  if (err) throw err;
  console.log("Berhasil menambahkan line");
});

if (existsSync("./data.log")) {
  fs.unlink("data.log", function (err) {
    if (err) throw err;
    console.log("File berhasil dihapus");
  });
} else {
  console.log("File tidak ditemukan");
}
