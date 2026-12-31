import { buatDompet } from "./dompet.js";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const dompet = buatDompet(100000);

let jawaban = "";
while (jawaban !== "keluar") {
  jawaban = await rl.question("Mau ambil berapa? ");
  if (jawaban !== "keluar") {
    const nominal = Number(jawaban);
    try {
      const saldoSekarang = dompet.ambil(nominal);
      console.log(
        "✅ Berhasil Ambil " + nominal + ". Saldo Sekarang: " + saldoSekarang,
      );
    } catch (error) {
      console.log("❌ Gagal ambil " + nominal + ": " + error.message);
    }
  }
}
console.log("Saldo Akhir: " + dompet.cekSaldo());
rl.close();
