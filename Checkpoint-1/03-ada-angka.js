function adaAngka(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return true;
    }
  }
  return false;
}

console.log(adaAngka([4, 7, 2], 2)); // Harusnya True
console.log(adaAngka([4, 7, 2], 4)); // Harusnya True
console.log(adaAngka([4, 7, 2], 9)); // Harusnya False
console.log(adaAngka([], 2)); // Harusnya False
console.log(adaAngka([2, 4, 2], 2)); // Harusnya True
