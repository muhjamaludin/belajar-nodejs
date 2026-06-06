var str1 = "Hello World";
var str2 = new String("Hello World");

var str1 = "hello ";
var str2 = "world ";
var str3 = "from nodejs";

console.log(str1 + str2 + str3);

console.log("---parseInt()---");
console.log(parseInt("123"));
console.log(parseInt("123.34"));
console.log(parseInt("-123"));
console.log(parseInt("0.12"));
console.log(parseInt("12abc"));
console.log("---parseFloat()---");
console.log(parseFloat("123"));
console.log(parseFloat("123.34"));
console.log(parseFloat("-123"));
console.log(parseFloat("0.12"));
console.log("--".repeat(20));

console.log("Angka ke String");
var x = 86;
var str = x + "";
var angka = 999;
var str = angka.toString();
console.log("--".repeat(20));

console.log("Memecah String");
var kota = "Medan,Binjai,Bogor,Bandung";
var arrKota = kota.split(",");

console.log(arrKota);

for (let index in arrKota) {
  console.log(arrKota[index]);
}
console.log("--".repeat(20));

console.log("Check Panjang Data String");
var nama = "John Doe";
console.log("Panjang String : " + nama.length);
console.log("--".repeat(20));

console.log("Mengambil Data");
var str = "hello, from the other side";
console.log(str.substring(5, 10));
console.log(str.substring(1, 5));
console.log(str.substring(0, 5));
console.log(str.substring(0, str.length));
console.log("-".repeat(20));

console.log("Karakter Upper and Lower Case");
var nama = "John Doe";
console.log(nama.toUpperCase());
console.log(nama.toLowerCase());
console.log("--".repeat(20));

console.log("Mengetahui Index String");
var nama = "John Doe";
console.log("---indexOf---");
console.log(nama.indexOf("ohn"));
console.log(nama.indexOf("ode"));
console.log(nama.indexOf("o"));
console.log("---lastIndexOf---");
console.log(nama.lastIndexOf("ohn"));
console.log(nama.lastIndexOf("ode"));
console.log(nama.lastIndexOf("o"));
console.log("--".repeat(20));

console.log("Mengambil karakter");
var nama = "John ode";
console.log(nama.charAt(0));
console.log(nama.charAt(1));
console.log(nama.charAt(6));
console.log(nama.charAt(nama.length));
console.log(nama.charAt(nama.length - 1));
