function hitungGenap(arr){
    let simpanNilai = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] % 2 === 0){
            simpanNilai++;
        }
    }
    return simpanNilai;
}

console.log(hitungGenap([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // normal → harusnya 5
console.log(hitungGenap([1, 3, 5, 7, 9]));                 // tanpa genap → harusnya 0
console.log(hitungGenap([1, -4, 5, 6, -8, 10]));           // negatif → harusnya 4
console.log(hitungGenap([0, 3, 4, 7, 10]));                // ada nol → harusnya 3
console.log(hitungGenap([]));                              // kosong → harusnya 0