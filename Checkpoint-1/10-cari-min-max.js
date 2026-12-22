function cariMinMax(arr) {
  let tertinggi = arr[0];
  let terendah = arr[0];
  if(arr.length === 0) {
    return { terendah: null, tertinggi: null };
  }
   else { 
    for (let i = 0; i < arr.length; i++) {
    if (arr[i] > tertinggi) {
      tertinggi = arr[i];
    }

    if (arr[i] < terendah) {
      terendah = arr[i];
    }
  }
   }
  return { terendah: terendah, tertinggi: tertinggi };
}

console.log(cariMinMax([70, 85, 60, 95, 80])); // Test normal > Hasilnya { terendah: 60, tertinggi: 95 }
console.log(cariMinMax([-70, -85, -60])); // Test negatif > Hasilnya { terendah: -85, tertinggi: -60 }
console.log(cariMinMax([70])); // Test 1 angka > Hasilnya { terendah: 70, tertinggi: 70 }
console.log(cariMinMax([])); // Test empty array > Hasilnya null
console.log(cariMinMax([70, 70, 70])); // Test semua nilai sama > Hasilnya { terendah: 70, tertinggi: 70 }
