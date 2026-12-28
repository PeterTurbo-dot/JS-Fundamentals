function buatDompet(saldoAwal) {
  return {
    tambah: function (nominal) {
      if (nominal > 0) {
        saldoAwal += nominal;
        return saldoAwal;
      }
      console.log("Nominal tidak valid");
    },
    ambil: function (nominal) {
      if (nominal <= saldoAwal) {
        saldoAwal -= nominal;
        return saldoAwal;
      } else if (nominal < 0) {
        console.log("Nominal tidak valid");
      }
      console.log("Saldo tidak cukup, " + "Saldo Sekarang : " + saldoAwal);
    },
    cekSaldo: function () {
      return saldoAwal;
    },
  };
}
//Case Normal
// const dompetRey = buatDompet(100000);
// dompetRey.tambah(50000);    // 150000
// dompetRey.ambil(30000);     // 120000
// dompetRey.ambil(500000);    // "Saldo tidak cukup"
// dompetRey.cekSaldo();       // 120000

//Case Saldo Pas
// const dompetCun = buatDompet(200000);
// dompetCun.ambil(200000); // 200000
// dompetCun.cekSaldo(); // 0
// console.log(dompetCun.cekSaldo());


//CASE Nominal yang diambil lebih dari Saldo
// const dompetGun = buatDompet(2000);
// dompetGun.ambil(300000); // 200000
// dompetGun.cekSaldo(); // 2000
// console.log(dompetGun.cekSaldo());


//Case Nominal 0 dan Negatif
// const dompetLer = buatDompet(0);
// dompetLer.tambah(-1000); // -1000
// dompetLer.cekSaldo(); // 0
// console.log(dompetLer.cekSaldo());

//Akses nilai dari luar
// console.log(dompetRey.saldo)
