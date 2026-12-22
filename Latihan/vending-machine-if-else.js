const hargaMinum = 5000;
let stokMesin = 3;
let jumlahBeli = 3;
let uangPembeli = 15000;

let totalBayar = jumlahBeli * hargaMinum; //15

if (stokMesin < jumlahBeli) {
  console.log("Stok tidak mencukupi");
} else if (uangPembeli < totalBayar) {
  console.log("Uang tidak mencukupi");
} else {
  stokMesin = stokMesin - jumlahBeli; // 10 - 5
  let kembalian = uangPembeli - totalBayar; // 20 - 25
  console.log("Minuman keluar: " + jumlahBeli);
  console.log("Kembalian: " + kembalian);
}