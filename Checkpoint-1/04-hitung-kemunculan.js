function hitungKemunculan(arr, target){
    let jumlahTarget = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] === target) {
            jumlahTarget++
        }
    }
    return jumlahTarget
}

console.log(hitungKemunculan([2, 5, 2, 8, 2], 2)) // Normal case, Target hasilnya 3
console.log(hitungKemunculan([2, 5, 2, 8, 2], 10)) // Case target tidak ada dalam array, Hasilnya "0"
console.log(hitungKemunculan([], 10)) // Case array kosong,  Hasilnya "0"
console.log(hitungKemunculan([2, 2, 2], 2)) // Case semua element = target, hasilnya 3
console.log(hitungKemunculan([2, 2, 2], -2)) // Case semua element = negatif, hasilnya 0
console.log(hitungKemunculan([12, 12, 2], 2)) // Case target cuman 1, Hasilnya 1