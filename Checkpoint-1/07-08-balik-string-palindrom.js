function balikString(str) {
  let result = "";
  for (let i = 1; i <= str.length; i++) {
    result = result + str[str.length - i];
  }
  return result;
}

function isPalindrom(kata) {
  let lowerText = kata.toLowerCase();
  return lowerText === balikString(lowerText);
}

console.log(isPalindrom("katak")); // Palindrom biasa => True
console.log(isPalindrom("Katak")); // Palindrom biasa, tapi pake huruf kapital => True
console.log(isPalindrom("buku")); //  Bukan Palindrom => False
console.log(isPalindrom("A")); // 1 Huruf => True
console.log(isPalindrom("")); // Palindrom, Empty String => True, Karena mau di baca dari belakang dan depan tetap sama, tidak berubah, Empty String
console.log(isPalindrom("kasur rusak")); // Palindrome => True
