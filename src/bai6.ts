let num1: number = 8;
let num2: number = 2;
let num3: number;

let num4: string = "10";
let num5: boolean = true;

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