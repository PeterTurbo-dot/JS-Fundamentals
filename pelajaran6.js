function cariTertinggi(arr) {
  if (arr.length === 0) {
    return null;
  }
  let tertinggi = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > tertinggi) {
      tertinggi = arr[i];
    }
  }
  return tertinggi;
}

console.log(cariTertinggi([70, 85, 60])); // harusnya 85
console.log(cariTertinggi([100, 70, 85, 60])); // harusnya 100
console.log(cariTertinggi([70, 85, 60, 100])); // harusnya 100
console.log(cariTertinggi([-70, -85, -60, -20])); // harusnya -20
console.log(cariTertinggi([70])); // harusnya 70
console.log(cariTertinggi([])); // harusnya null
