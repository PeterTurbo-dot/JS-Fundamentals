function hitungFrekuensi(arr) {
  const hasil = {};
  for (let i = 0; i < arr.length; i++) {
    const angka = arr[i]; // 2
    if (hasil[angka] === undefined) { // Ini cek jika value pada key 2 itu undefined atau tidak 
      hasil[angka] = 1; //pertama kali muncul → mulai hitung dari 1
    } else {
      hasil[angka]++; // udah pernah muncul → tambah 1
    }
  }
  return hasil;
}

console.log(hitungFrekuensi([2, 5, 2, 8, 2, 5])); // Harusnya { '2': 3, '5': 2, '8': 1 }
console.log(hitungFrekuensi([2, 5, -2, 8, 2, 5])); // Hasilnya { '2': 2, '5': 2, '8': 1, '-2' : 1 }
console.log(hitungFrekuensi([])); // Hasilnya Empty Object
console.log(hitungFrekuensi([0, 0, 0])); // Hasilnya 0 = 3
console.log(hitungFrekuensi(["NaN", "nan", "NaN"])); // Hasilnya NaN = 2, nan = 1