import { buatDompet } from "./dompet.js";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const dompet = buatDompet(100000);

let jawaban = "";
while (jawaban !== "keluar") {
  jawaban = await rl.question("Mau ambil berapa? ");
  if (jawaban !== "keluar") {
    try {
      const nominal = dompet.ambil(Number(jawaban));
      console.log(
        "✅ Berhasil Ambil " + jawaban + ". Saldo Sekarang: " + nominal,
      );
    } catch (error) {
      console.log("❌ Gagal Ambil : " + error.message);
    }
  }
}
console.log("Saldo Akhir: " + dompet.cekSaldo());
rl.close();
