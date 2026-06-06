function fungsiPertama() {
  console.log("Fungsi dipanggil");
}
function tambah(a, b) {
  return a + b;
}
var hasil = tambah(1, 1);
console.log(hasil);
console.log("-".repeat(20));

console.log("Callback");
function callKali(a, b, callback) {
  var c = a * b;
  callback(c, "Hasil = ");
}
callKali(5, 2, function (hasil, pesan) {
  if (hasil > 0) {
    console.log(pesan + hasil);
  }
});
