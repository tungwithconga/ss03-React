function toNumber(value: number | string): number | null {
    const num = typeof value === "number" ? value : Number(value);
    return isNaN(num) ? null : num;
}

function add(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) return "Giá trị không hợp lệ";
    return numA + numB;
}

function subtract(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) return "Giá trị không hợp lệ";
    return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) return "Giá trị không hợp lệ";
    return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) return "Giá trị không hợp lệ";
    if (numB === 0) return "Không thể chia cho 0";
    return numA / numB;
}

console.log(add("5", 3));       
console.log(subtract("10", "2"));
console.log(multiply(4, "2"));    
console.log(divide("8", "2"));    
console.log(add("abc", 2));       
console.log(divide(5, 0));        