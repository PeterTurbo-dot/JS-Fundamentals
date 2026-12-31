import { buatDompet } from "./dompet.js";

function coba(aksi) {
  try {
    return aksi();
  } catch (error) {
    return "Error: " + error.message;
  }
}

const dompet = buatDompet(100000);
console.log(coba(() => dompet.tambah(NaN))); // Expected Output : Error: Nominal tidak valid
console.log(coba(() => dompet.cekSaldo())); // Expected Output : 100000
console.log(coba(() => dompet.ambil(NaN))); // Expected Output : Error: Nominal tidak valid
console.log(coba(() => dompet.cekSaldo())); // Expected Output : 100000

console.log("")
console.log("")

const dompet2 = buatDompet(100000); 
console.log(coba(() => dompet2.tambah(10000))); // Expected Output : 110000
console.log(coba(() => dompet2.ambil(30000))); // Expected Output : 80000

