let nama_variabel;

let namaDepan;
let namaBelakang;
let umur;

namaDepan = "King";
namaBelakang = "Kong";
umur = 86;

let nama_depan = "King";
let nama_belakang = "Kong";
let umur_ = 86;

// nama
var nama;

/* nama
    namaDepan
    namaBelakang
*/
var namaDepan_, namaBelakang_;

var a, b;
a = 6;
b = 9;
// Penjumlahan
var c = a + b;
console.log(c);
// Pengurangan
var c = a - b;
console.log(c);
// Perkalian
var c = a * b;
console.log(c);
// Pembagian
var c = a / b;
console.log(c);
console.log("==".repeat(20));

console.log("Fungsi Matematika");
var x, y;
x = 5;
y = 4.5;
console.log(Math.max(x, y));
console.log(Math.sqrt(x + y));
console.log(Math.exp(x));
console.log(Math.pow(Math.E, x));
console.log(Math.random());
console.log("==".repeat(20));

console.log("Operator Perbandingan");
var x, y;
x = 8;
y = 6;
console.log(x == y);
console.log(x != y);
console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);
console.log("==".repeat(20));

console.log("Operator Logika");
console.log(x < y && x != y);
console.log(!(x != y));
console.log(x == y || x < y);
console.log("==".repeat(20));

console.log("Penambahan dan Pengurangan");
x = 7;
x = x + 1;
console.log(x);
x--;
console.log(y);
console.log("--".repeat(20));

console.log("Kondisi/Keputusan");
x = 5;
if (x < 5) {
  console.log("Lebih kecil dari lima");
} else if (x == 5) {
  console.log("x sama dengan 5");
} else {
  console.log("x  lebih besar dari 5");
}
console.log("--".repeat(20));

console.log("Ternary");
((x = 8), (y = 6));
console.log(x > y ? "iya" : "tidak");
console.log("--".repeat(20));

console.log("Switch...Case");
nama = "budi";
switch (nama) {
  case "budi":
    console.log("Ini budi");
    break;
  case "andi":
    console.log("Ini bukan budi");
    break;
}
console.log("--".repeat(20));

console.log("Perulangan");
for (let i = 0; i < 10; i++) {
  console.log(i);
}
i = 10;
while (i > 0) {
  console.log(i);
  i = parseInt(i) / 2;
}
