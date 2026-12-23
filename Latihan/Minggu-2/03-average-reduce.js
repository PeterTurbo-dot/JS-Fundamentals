function average(arr) {
  if (arr.length === 0) {
    return null;
  }
  const total = arr.reduce((angka, n) => angka + n, 0);
  let rataRata = total / arr.length;
  return rataRata;
}

//TEST CASE

console.log(average([70, 85, 60])); // Harusnya 71.66
console.log(average([70, 85, -60])); // Harusnya 31.66
console.log(average([70, 0.85, 60])); // Harusnya 43.61
console.log(average([-70, 0.85])); // Harusnya -34.575
console.log(average([])); // Harusnya Null
console.log(average([10])); // Harusnya 10
