// Cara pertama sama seperti membuat variabel biasa
var arr = [];
// Cara kedua dengan menggunakan keyword new untuk membentuk objek array
var arr = new Array();
// Cara ketiga membuat variabel array dan langsung mengisi datanya
var arr = [1, 2, 3];

arr[0] = 1;
arr[1] = 2;
arr[2] = 3;

arr.push(4);
arr.push(5);
arr.push(6);

// menampilkan data
console.log(arr);
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// edit
arr[1] = 0;
arr[0] = 2;
console.log(arr);

// menghapus data
arr.pop();
console.log(arr);
// menghapus data dengan index
var index = 0;
arr.splice(index, 1); // parameter pertama adalah index awal,
// parameter kedua banyak data yang ingin dihapus
console.log(arr);
