"use strict";
let num1 = 8;
let num2 = 2;
let num3;
let num4 = "10";
let num5 = true;
num3 = num1 + num2;
console.log("Cộng:", num3);
num3 = num1 - num2;
console.log("Trừ:", num3);
num3 = num1 * num2;
console.log("Nhân:", num3);
num3 = num1 / num2;
console.log("Chia:", num3);
let result = num4 + num5;
console.log("num4 + num5:", result);
// Giải thích:
// Khi cộng một chuỗi với một giá trị boolean, JavaScript/TypeScript sẽ tự động chuyển giá trị boolean thành chuỗi ("true" hoặc "false") rồi nối vào chuỗi ban đầu.
// Vì vậy, "10" + true
