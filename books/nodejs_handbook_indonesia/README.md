# Node.js Handbook

Source: [Playstore](https://play.google.com/books/reader?id=9WhZDwAAQBAJ&pg=GBS.PA8)

Rewrite: 6 Juni 2026

## Deskripsi

Repository ini berisi kumpulan contoh kode dan latihan dari buku **Node.js Handbook** (bahasa Indonesia) yang di-rewrite ulang menggunakan **ESM (ECMAScript Modules)** daripada **CommonJS**. Semua file `.js` di project ini menggunakan sintaks `import` dan `export` sesuai standar ESM modern.

## Modul Sistem

Project ini menggunakan **ESM (ECMAScript Modules)** yang ditandai dengan:

- `"type": "module"` di `package.json`
- Penggunaan `import ... from "..."` untuk mengimpor modul
- Penggunaan `export` untuk mengekspor fungsi atau variabel

Contoh modul sederhana (`modulesederhana.js`):

```javascript
export const perkalian = function (x, y) {
  return x * y;
};
```

Contoh penggunaannya di `index.js`:

```javascript
import { perkalian } from "./modulesederhana.js";

var hasil = perkalian(5, 5);
console.log(hasil);
```

> Catatan: Dengan ESM, kita **tidak** menggunakan `require()` dan `module.exports` seperti pada CommonJS.

## Daftar File

| File | Deskripsi |
| --- | --- |
| `index.js` | Entry point project, mendemonstrasikan penggunaan module sederhana |
| `modulesederhana.js` | Contoh module ESM sederhana dengan export fungsi `perkalian` |
| `aplikasi_pertama.js` | Aplikasi HTTP server pertama menggunakan module `http` bawaan Node.js |
| `dasar_javascript.js` | Dasar-dasar JavaScript: variabel, operator, kondisi, perulangan |
| `array.js` | Operasi array: membuat, menambah, mengedit, dan menghapus data |
| `fungsi.js` | Fungsi dan callback di JavaScript |
| `json.js` | Object/JSON: akses data, cek atribut, dan edit data |
| `string.js` | Manipulasi string: parseInt, parseFloat, substring, indexOf, dll |
| `Aritmatika.js` | Constructor & method (prototype) untuk modul aritmatika, di-export dengan `export default` |

## Cara Menjalankan

Pastikan Node.js sudah terpasang, lalu jalankan salah satu file contoh:

```bash
node index.js
node aplikasi_pertama.js
node dasar_javascript.js
```

## Dependensi

- `express` ^5.2.1
