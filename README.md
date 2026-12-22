# JS Logic Exercises

Kumpulan latihan logika dasar JavaScript dari proses belajar ulang software engineering.
Setiap soal dikerjakan dengan alur: pahami input/output → tulis test case → kode → jalankan test.

## Isi Repo

- `Checkpoint-1/` — 10 soal logika dasar
- `Latihan/` — latihan per materi (if/else, operator logika, loop, function)

## Daftar Soal Checkpoint 1

| No  | File                              | Deskripsi                                    | Konsep                                |
| --- | --------------------------------- | -------------------------------------------- | ------------------------------------- |
| 1   | `01-cari-tertinggi.js`            | Mencari nilai tertinggi di array             | Loop, running maximum, guard clause   |
| 2   | `02-hitung-genap.js`              | Menghitung jumlah angka genap                | Loop, modulo, counter                 |
| 3   | `03-ada-angka.js`                 | Mengecek apakah angka ada di array           | Early return                          |
| 4   | `04-hitung-kemunculan.js`         | Menghitung berapa kali target muncul         | Counter, 2 parameter                  |
| 5   | `05-ambil-genap.js`               | Mengambil semua angka genap ke array baru    | `push`                                |
| 6   | `06-fizz-buzz.js`                 | FizzBuzz dari 1 sampai n                     | Urutan kondisi `if / else if`         |
| 7–8 | `07-08-balik-string-palindrom.js` | Membalik string & mengecek palindrom         | String, reuse function, `toLowerCase` |
| 9   | `09-hitung-frekuensi.js`          | Menghitung frekuensi tiap angka              | Object (key-value)                    |
| 10  | `10-cari-min-max.js`              | Mencari nilai terendah & tertinggi sekaligus | Running min & max, return object      |

## Cara Menjalankan

Butuh [Node.js](https://nodejs.org/). Jalankan salah satu file:

```bash
node Checkpoint-1/01-cari-tertinggi.js
```

Setiap file berisi function + test case di bagian bawah, lengkap dengan hasil yang diharapkan di komentar.
