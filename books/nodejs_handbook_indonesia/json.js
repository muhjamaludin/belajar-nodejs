var kostumer = {
  nama: "John Doe",
  email: "john@doe.com",
  umur: 99,
  tglDaftar: new Date(),
  alamat: {
    negara: "Indonesia",
    provinsi: "Sumut",
  },
};
console.log(kostumer);
console.log("-".repeat(20));

console.log("Mengakses Data");
console.log("Nama : " + kostumer.nama);
console.log("Email : " + kostumer.email);
console.log("Umur : " + kostumer.umur);
console.log("Tanggal Daftar : " + kostumer.tglDaftar);
console.log("Negara : " + kostumer.negara);
console.log("Nama : " + kostumer["nama"]);

for (let att in kostumer) {
  console.log(att);
}
console.log("-".repeat(20));

console.log("Mengecek Attribut");
// check attribut
console.log(kostumer.hasOwnProperty("id"));
console.log(kostumer.hasOwnProperty("nama"));
console.log(kostumer.hasOwnProperty("email"));
console.log(kostumer.hasOwnProperty("alamat"));
console.log("-".repeat(20));

console.log("Edit Data");
kostumer.nama = "Rafael";
console.log(kostumer);
kostumer["email"] = "rafael@raf.com";
console.log(kostumer);
