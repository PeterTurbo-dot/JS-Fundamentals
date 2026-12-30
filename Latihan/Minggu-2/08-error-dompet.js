function buatDompet(saldoAwal) {
  let saldo = saldoAwal;
  return {
    tambah: function (nominal) {
      if (nominal <= 0) {
        throw new Error("Nominal tidak valid");
      }
      saldo += nominal;
      return saldo;
    },
    ambil: function (nominal) {
      if (nominal <= 0) {
        throw new Error("Nominal tidak valid");
      } else if (nominal > saldo) {
        throw new Error("Saldo tidak cukup");
      }
      saldo -= nominal;
      return saldo;
    },
    cekSaldo: function () {
      return saldo;
    },
  };
}

function coba(aksi) {
  try {
    return aksi();
  } catch (error) {
    return "Error: " + error.message;
  }
}

// console.log("CASE NORMAL")
const dompetRey = buatDompet(100000);
console.log(coba(() => dompetRey.tambah(50000))); // 150000
console.log(coba(() => dompetRey.ambil(30000))); // 120000
console.log(coba(() => dompetRey.ambil(500000))); // output : "Error: Saldo tidak cukup"
console.log(coba(() => dompetRey.cekSaldo())); // 120000
console.log("");
console.log("");

// console.log("CASE SALDO PAS")
const dompetCun = buatDompet(200000);
console.log(coba(() => dompetCun.ambil(200000))); // saldo pas → harusnya 0
console.log("");
console.log("");

// console.log("CASE Nominal yang diambil lebih dari Saldo")
const dompetGun = buatDompet(2000);
console.log(coba(() => dompetGun.ambil(300000))); // output : "Error: Saldo tidak cukup"
console.log(dompetGun.cekSaldo()); // saldo tetap setelah gagal → harusnya 2000
console.log("");
console.log("");

// console.log("Case Nominal 0 dan Negatif")
const dompetLer = buatDompet(0);
console.log(coba(() => dompetLer.tambah(-1000))); // harusnya "Error : Nominal tidak valid"
console.log("");
console.log("");

// console.log("Case Undefined")
// //Akses nilai dari luar
console.log(coba(() => dompetRey.saldo));

// console.log("REGRESSION TEST");
const dompetTes = buatDompet(100000);
console.log(coba(() => dompetTes.ambil(-5000))); // ambil minus → harusnya "Error: Nominal tidak valid"
console.log(coba(() => dompetTes.ambil(0))); // ambil nol → harusnya "Error: Nominal tidak valid"
console.log(coba(() => dompetTes.tambah(0))); // tambah nol → harusnya "Error: Nominal tidak valid"
console.log(coba(() => dompetTes.cekSaldo())); // saldo nggak berubah → Saldo : 100000

// console.log("DUA DOMPET");
const dompetA = buatDompet(1000);
const dompetB = buatDompet(1000);
dompetA.tambah(500);
console.log(coba(() => dompetA.cekSaldo())); // harusnya Outputnya : Saldo 1500
console.log(coba(() => dompetB.cekSaldo())); // dompet B nggak ikut berubah → harusnya Outputnya : Saldo 1000

const dompet = buatDompet(100000);
console.log(coba(() => dompet.ambil(-5000))); // harusnya "Error: Nominal tidak valid"

const hasil = dompet.ambil(999999);
console.log(hasil + 1000);
