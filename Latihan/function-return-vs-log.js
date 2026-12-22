function hitungTotal(harga, jumlah) {
  return harga * jumlah;
}

function sapa(nama) {
  console.log("Halo " + nama);
}

const a = hitungTotal(5000, 3);
console.log(a);
console.log(hitungTotal(2000, 2));

const b = sapa("Rey");
console.log(b);