function totalDiskon(arr){
    let barangDiskon = arr.filter((h) => h > 20000).map((h) => h * 0.1)

    return barangDiskon.reduce((t, n) => t + n, 0)
}

console.log(totalDiskon([10000, 25000, 5000, 40000]))