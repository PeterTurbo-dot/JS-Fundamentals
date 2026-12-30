import { buatDompet } from "./dompet.js";

const dompet = buatDompet(100000);

function prosesAmbil(nominal) {
  try {
    const saldoBaru = dompet.ambil(nominal);
    console.log("✅ Berhasil ambil " + nominal + ". Saldo sekarang: " + saldoBaru);
  } catch (error) {
    console.log("❌ Gagal ambil " + nominal + ": " + error.message);
  }
}

prosesAmbil(30000);
prosesAmbil(500000);
prosesAmbil(-1000);
console.log("Saldo akhir: " + dompet.cekSaldo());