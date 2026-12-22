function fizzBuzz(n) {
  let emptyArray = [];
  for (let i = 1; i <= n; i++) {
    if (i % 5 === 0 && i % 3 === 0) {
      emptyArray.push("FizzBuzz");
    } else if (i % 3 === 0) {
      emptyArray.push("Fizz");
    } else if (i % 5 === 0) {
      emptyArray.push("Buzz");
    }
    else {
        emptyArray.push(i)
    }
  }
  return emptyArray;
}
console.log(fizzBuzz(5)); // Hasilnya → [1, 2, "Fizz", 4, "Buzz"]
console.log(fizzBuzz(15)); // Hasilnya → Banyak brokk wkwkwk, tapi gua paham kok, 15 jadi fizz buzz karena dia dapat if pertama dimana % 5 atau  %3 = 0
console.log(fizzBuzz()); // Hasilnya → [] Array kosong
console.log(fizzBuzz(0)); // Hasilnya → [] Array kosong
console.log(fizzBuzz(-5)); // Hasilnya → [] Array kosong
