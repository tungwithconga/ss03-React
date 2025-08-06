let str: string = "2";
let num: number = 2;

// So sánh hai biến này bằng cả hai cách:
// == (so sánh lỏng)
console.log(str == num); // true

// === (so sánh chặt)
console.log(str === num); // false

// Giải thích:
// Toán tử == thực hiện ép kiểu nên "2" == 2 trả về true.
// Toán tử === so sánh cả giá trị và kiểu nên "2" === 2 trả về false vì kiểu dữ liệu không giống nhau.
