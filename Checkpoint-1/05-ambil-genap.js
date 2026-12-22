function ambilGenap(arr) {
  let arrayGenap = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      arrayGenap.push(arr[i]);
    }
  }
  return arrayGenap;
}

console.log(ambilGenap([3, 8, 5, 12, 7, 6])) // Case Normal, Hasilnya 8 ,12 ,6
console.log(ambilGenap([3, 5, 9])) // Case Ganjil, Hasilnya Array Kosong
console.log(ambilGenap([3, -2, 10])) // Case Ada nilai negatif, Hasilnya -2, 10
console.log(ambilGenap([])) // Case Array kosong, Hasilnya Array Kosong
console.log(ambilGenap([4, 3, 7, 10])) // Case nilai genap di awal dan akhir, Hasilnya 4, 10