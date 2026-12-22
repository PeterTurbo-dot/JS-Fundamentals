let umur = 16;
let punyaTiket = true;
let member = false;
let bawaVoucher = true;
let totalBelanja = 50000
let dapatDiskon = member || totalBelanja >= 50000;

console.log(umur >= 17 && punyaTiket);
console.log(member || bawaVoucher);
console.log(!punyaTiket);
console.log(umur >= 17 || member);
console.log("Dapat Diskon : ", dapatDiskon)