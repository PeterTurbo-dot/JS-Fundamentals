function totalDiskon(arr){
    let barangDiskon = arr.filter((h) => h > 20000).map((h) => h * 0.1)

    return barangDiskon.reduce((t, n) => t + n, 0)
}

console.log(totalDiskon([10000, 25000, 5000, 40000])) // TEST NORMAL = 6500
console.log(totalDiskon([65000, 40000]))// TEST SEMUA DAPAT DISKON = 10500
console.log(totalDiskon([0])) // TEST ARRAY KOSONG = 0
console.log(totalDiskon([])) // TEST ARRAY KOSONG = 0