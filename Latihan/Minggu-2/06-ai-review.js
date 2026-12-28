const belanja = [
  { nama: "Pensil", harga: 2000, jumlah: 3 }, 
  { nama: "Buku", harga: 5000, jumlah: 4 },
  { nama: "Penghapus", harga: 3000, jumlah: 2 },
];

function ringkasanBelanja(keranjang) {
  const totalItem = keranjang.reduce((sum, item) => sum + item.jumlah, 0 );
  if (keranjang.length === 0) {
    return { totalItem : 0, totalHarga : 0, barangTermahal : null };
  }
  const totalHarga = keranjang.reduce(
      (total, b) => total + b.harga * b.jumlah,
      0,
    );
    const urut = keranjang.slice().sort((a, b) => b.harga - a.harga);
    const barangTermahal = urut[0].nama;
    return { totalItem, totalHarga, barangTermahal };
}

console.log(
  ringkasanBelanja([
    { nama: "Pulpen", harga: 2000, jumlah: 3 },
    { nama: "Selotip", harga: 5000, jumlah: 5 }, 
    { nama: "Penggaris", harga: 3000, jumlah: 4 }, 
  ]),
); // keranjang normal → harusnya { totalItem: 12, totalHarga: 43000, barangTermahal: 'Selotip' }

console.log(ringkasanBelanja([])); // Keranjang Kosong -> Hasilnya Tidak ada belanja

console.log(
  ringkasanBelanja([
    { nama: "Pulpen", harga: 6000, jumlah: 3 },
    { nama: "Selotip", harga: 5000, jumlah: 5 },
    { nama: "Penggaris", harga: 6000, jumlah: 4 }])
); // Keranjang yang 2 barang harganya sama -> harusnya { totalItem: 12, totalHarga: 67000, barangTermahal: 'Pulpen' }


console.log(ringkasanBelanja(belanja)); // Array Asli

console.log(belanja); // harusnya urutan tetap: Pensil, Buku, Penghapus

console.log(
  ringkasanBelanja([
    { nama: "Pulpen", harga: 6000, jumlah: 3 },
    { nama: "Selotip", harga: 5000, jumlah: 5 },
    { nama: "Penggaris", harga: 6000, jumlah: 4 },
    { nama: "Spidol", harga: 10000, jumlah: 6 },
])
);

/*

Bug 1:
Harusnya kalau keranjang nya kosong return { totalItem: 0, totalHarga: 0, barangTermahal: null }, 
Tapi terjadi crash (TypeError)
Penyebabnya tidak ada validasi, jadi tambahkan If Else untuk cek totalItem

Bug 2:
Harusnya Nilai keranjang diambil dari jumlah item yang dibeli
Tapi nilai totalItem diambil dari jumlah tipe barang yang dibeli bukan jumlahBarang yang dibeli
Penyebabnya baris 1 pada fungsi pada variabel totalItem

Bug 3:
Harusnya array asli tidak berubah
Tapi kita malah ngubah array asli
Penyebanya tidak menggunakan slice

*/
