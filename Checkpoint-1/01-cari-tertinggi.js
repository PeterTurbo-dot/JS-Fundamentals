function cariTertinggi(arr) {
  if (arr.length === 0) {
    return null;
  }
  return arr.reduce((tertinggi, n) => {
    if(tertinggi > n) {
      return tertinggi
    }
    return n
  }, arr[0])
}

console.log(cariTertinggi([70, 85, 60])); // harusnya 85
console.log(cariTertinggi([100, 70, 85, 60])); // harusnya 100
console.log(cariTertinggi([70, 85, 60, 100])); // harusnya 100
console.log(cariTertinggi([-70, -85, -60, -20])); // harusnya -20
console.log(cariTertinggi([70])); // harusnya 70
console.log(cariTertinggi([])); // harusnya null
