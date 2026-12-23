function totalDiskon(hargaBarang) {
  return hargaBarang
    .filter((h) => h > 20000)
    .map((h) => Math.floor(h * 0.1))
    .reduce((total, diskon) => total + diskon, 0);
}

console.log(totalDiskon([10000, 25000, 5000, 40000])) // TEST NORMAL = 6500
console.log(totalDiskon([65000, 40000]))// TEST SEMUA DAPAT DISKON = 10500
console.log(totalDiskon([0]))  // harga 0, nggak didiskon → 0
console.log(totalDiskon([])) // TEST ARRAY KOSONG = 0
console.log(totalDiskon([20000])); // boundary pas 20.000 → nggak didiskon → 0
console.log(totalDiskon([20001])); // boundary di atas 20.000 → didiskon → 2000
console.log(totalDiskon([20005])); // pembulatan ke bawah: 2000,5 → 2000