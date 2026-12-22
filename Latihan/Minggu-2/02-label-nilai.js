function labelNilai(arr) {
    const hasil = arr.map((n) => {
        if(n >= 75) {
            return "Lulus"
        }
        return "Tidak Lulus"
    })

    return hasil
}
console.log(labelNilai([80, 60, 75]) )
console.log(labelNilai([75, 75, 75]) )
console.log(labelNilai([]) )
console.log(labelNilai([-75]) )
