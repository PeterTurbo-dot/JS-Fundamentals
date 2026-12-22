function labelNilai(arr) {
    const hasil = arr.map((n) => {
        if(n >= 75) {
            return "Lulus"
        }
        return "Tidak Lulus"
    })

    return hasil
}
console.log(labelNilai([80, 60, 75]) ) //Case Normal > 80, 75  Lulus
console.log(labelNilai([75, 75, 75]) ) // Case semua Lulus > [ 'Lulus', 'Lulus', 'Lulus' ]
console.log(labelNilai([]) ) //Case Array kosong > []
console.log(labelNilai([-75]) ) //Case nilai negatif > Tidak Lulus
console.log(labelNilai([75, 74, 75]) ) //Case nilai di bawah batas > [ 'Lulus', 'Tidak Lulus', 'Lulus' ]
