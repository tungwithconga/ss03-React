let sentence: string = "hello world";

let uniqueChars: string = Array.from(new Set(sentence)).join("");

console.log(uniqueChars);