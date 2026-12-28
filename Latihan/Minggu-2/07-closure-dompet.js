function buatDompet(saldoAwal) {
  let saldo = saldoAwal;
  return {
    tambah: function (nominal) {
      if (nominal > 0) {
        saldo += nominal;
        return saldo;
      }
      if (nominal <= 0) {
        return "Nominal tidak valid, " + "Saldo Sekarang : " + saldo;;
      }
    },
    ambil: function (nominal) {
      if (nominal <= 0) {
        return "Nominal tidak valid, " + "Saldo Sekarang : " + saldo;;
      } else if (nominal > saldo) {
        return "Saldo tidak cukup, " + "Saldo Sekarang : " + saldo;
      }
      saldo -= nominal;
      return saldo;
    },
    cekSaldo: function () {
      return saldo;
    },
  };
}
console.log("CASE NORMAL")
const dompetRey = buatDompet(100000);
console.log(dompetRey.tambah(50000)); // 150000
console.log(dompetRey.ambil(30000)); // 120000
console.log(dompetRey.ambil(500000)); // "Saldo tidak cukup"
console.log(dompetRey.cekSaldo()); // 120000
console.log("")
console.log("")

console.log("CASE SALDO PAS")
const dompetCun = buatDompet(200000);
console.log(dompetCun.ambil(200000)); // 200000  ← output 0
console.log("")
console.log("")

console.log("CASE Nominal yang diambil lebih dari Saldo")
const dompetGun = buatDompet(2000);
console.log(dompetGun.ambil(300000)); // 200000  ← output "Saldo tidak cukup"
console.log("")
console.log("")

console.log("Case Nominal 0 dan Negatif")
const dompetLer = buatDompet(0);
console.log(dompetLer.tambah(-1000)); // -1000   ← output "Nominal tidak valid"
console.log("")
console.log("")

console.log("Case Undefined")
//Akses nilai dari luar
console.log(dompetRey.saldo)
