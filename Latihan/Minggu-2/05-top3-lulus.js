const murid = [
  { nama: "Andi", nilai: 70 },
  { nama: "Budi", nilai: 95 },
  { nama: "Cici", nilai: 60 },
  { nama: "Dodi", nilai: 85 },
  { nama: "Euis", nilai: 80 },
];

function top3Lulus(daftarMurid) {
  return daftarMurid
    .filter((m) => m.nilai >= 75)
    .sort((a, b) => b.nilai - a.nilai)
    .slice(0, 3)
    .map((m) => m.nama);
}

console.log(top3Lulus(murid)) // normal → harusnya [ 'Budi', 'Dodi', 'Euis' ]
console.log(top3Lulus([
  { nama: "Fani", nilai: 90 },
  { nama: "Gilang", nilai: 50 },
  { nama: "Hana", nilai: 76 },
])); // lulus cuma 2 → harusnya [ 'Fani', 'Hana' ]
console.log(top3Lulus([
  { nama: "Iwan", nilai: 60 },
  { nama: "Joko", nilai: 74 },
])); // nggak ada yang lulus → harusnya []
console.log(top3Lulus([])); // kosong → harusnya []
console.log(top3Lulus([
  { nama: "Kiki", nilai: 75 },
  { nama: "Lala", nilai: 74 },
])); // // boundary 75 vs 74 → harusnya [ 'Kiki' ]
console.log(top3Lulus([
  { nama: "Mira", nilai: 80 },
  { nama: "Nana", nilai: 95 },
  { nama: "Oki", nilai: 80 },
  { nama: "Putu", nilai: 90 },
])); // nilai sama → harusnya [ 'Nana', 'Putu', 'Mira' ]
console.log(murid); // Harusnya object murid tidak berubah
