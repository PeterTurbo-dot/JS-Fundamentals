const nilai = [80, 65, 90, 70];
let total = 0;

if (nilai.length === 0) {
  console.log("Belum ada nilai");
} else {
  for (let i = 0; i < nilai.length; i++) {
    total = total + nilai[i];
  }
  const average = total / nilai.length;

  console.log(total);
  console.log(average);
}
